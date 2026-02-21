import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import PaytmChecksum from 'paytmchecksum';

dotenv.config();

const app = express();
const port = process.env.PORT || 8787;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const resolveHost = (environment) => {
  return environment === 'production' ? 'https://securegw.paytm.in' : 'https://securegw-stage.paytm.in';
};

const resolveWebsite = (environment, configuredWebsite) => {
  if (configuredWebsite) return configuredWebsite;
  return environment === 'production' ? 'DEFAULT' : 'WEBSTAGING';
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'paytm-init' });
});

const buildCallbackRedirectUrl = ({ status, message, orderId, txnId, amount, verified }) => {
  const frontendCallbackBase =
    process.env.PAYTM_FRONTEND_CALLBACK_URL || 'http://localhost:5173/paytm/callback';

  const query = new URLSearchParams({
    status: status || 'UNKNOWN',
    message: message || 'Payment status received',
    orderId: orderId || '',
    txnId: txnId || '',
    amount: amount || '',
    verified: verified ? 'true' : 'false',
  });

  return `${frontendCallbackBase}?${query.toString()}`;
};

app.post('/api/paytm/initiate', async (req, res) => {
  try {
    const amount = Number(req.body?.amount || 1);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const environment = (process.env.PAYTM_ENV || 'stage').toLowerCase();
    const mid = process.env.PAYTM_MID;
    const merchantKey = process.env.PAYTM_MKEY;
    const callbackUrl = process.env.PAYTM_CALLBACK_URL || `http://localhost:${port}/api/paytm/callback`;
    const websiteName = resolveWebsite(environment, process.env.PAYTM_WEBSITE);

    if (!mid || !merchantKey) {
      return res.status(500).json({
        error: 'Paytm is not configured. Set PAYTM_MID and PAYTM_MKEY in .env',
      });
    }

    const orderId = `SGS${Date.now()}${Math.floor(Math.random() * 1000)}`;
    const paymentRequestBody = {
      requestType: 'Payment',
      mid,
      websiteName,
      orderId,
      callbackUrl,
      txnAmount: {
        value: amount.toFixed(2),
        currency: 'INR',
      },
      userInfo: {
        custId: `SGS-CUST-${Date.now()}`,
      },
    };

    const checksum = await PaytmChecksum.generateSignature(
      JSON.stringify(paymentRequestBody),
      merchantKey
    );

    const host = resolveHost(environment);
    const initiateUrl = `${host}/theia/api/v1/initiateTransaction?mid=${mid}&orderId=${orderId}`;

    const initiateResponse = await fetch(initiateUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        body: paymentRequestBody,
        head: {
          signature: checksum,
        },
      }),
    });

    const payload = await initiateResponse.json();

    if (!initiateResponse.ok || !payload?.body?.txnToken) {
      return res.status(500).json({
        error: payload?.body?.resultInfo?.resultMsg || 'Failed to create Paytm transaction',
        details: payload,
      });
    }

    return res.json({
      mid,
      orderId,
      amount: amount.toFixed(2),
      txnToken: payload.body.txnToken,
      environment,
    });
  } catch (error) {
    return res.status(500).json({
      error: error?.message || 'Unexpected Paytm integration error',
    });
  }
});

app.post('/api/paytm/callback', async (req, res) => {
  try {
    const merchantKey = process.env.PAYTM_MKEY;
    if (!merchantKey) {
      return res.status(500).send('PAYTM_MKEY missing in environment');
    }

    const callbackPayload = { ...req.body };
    const checksumHash = callbackPayload.CHECKSUMHASH;
    delete callbackPayload.CHECKSUMHASH;

    const isVerified = checksumHash
      ? await PaytmChecksum.verifySignature(callbackPayload, merchantKey, checksumHash)
      : false;

    const redirectUrl = buildCallbackRedirectUrl({
      status: callbackPayload.STATUS,
      message: callbackPayload.RESPMSG,
      orderId: callbackPayload.ORDERID,
      txnId: callbackPayload.TXNID,
      amount: callbackPayload.TXNAMOUNT,
      verified: isVerified,
    });

    return res.redirect(302, redirectUrl);
  } catch (error) {
    const fallbackUrl = buildCallbackRedirectUrl({
      status: 'FAILED',
      message: error?.message || 'Failed to process callback',
      verified: false,
    });
    return res.redirect(302, fallbackUrl);
  }
});

app.get('/api/paytm/callback', (req, res) => {
  const redirectUrl = buildCallbackRedirectUrl({
    status: req.query?.STATUS,
    message: req.query?.RESPMSG || 'Callback received',
    orderId: req.query?.ORDERID,
    txnId: req.query?.TXNID,
    amount: req.query?.TXNAMOUNT,
    verified: false,
  });

  return res.redirect(302, redirectUrl);
});

app.listen(port, () => {
  console.log(`Paytm server listening on http://localhost:${port}`);
});
