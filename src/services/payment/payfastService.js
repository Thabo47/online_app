import axios from 'axios';

// PayFast configuration
const PAYFAST_CONFIG = {
  merchantId: process.env.REACT_APP_PAYFAST_MERCHANT_ID,
  merchantKey: process.env.REACT_APP_PAYFAST_MERCHANT_KEY,
  returnUrl: `${window.location.origin}/order/success`,
  cancelUrl: `${window.location.origin}/cart`,
  notifyUrl: `${process.env.REACT_APP_BACKEND_URL}/api/payments/notify`,
  // Sandbox URLs for testing
  sandbox: process.env.REACT_APP_PAYFAST_SANDBOX === 'true',
  baseUrl: process.env.REACT_APP_PAYFAST_SANDBOX === 'true' 
    ? 'https://sandbox.payfast.co.za' 
    : 'https://www.payfast.co.za'
};

// Generate signature for PayFast
const generateSignature = (data, passPhrase = null) => {
  // Create parameter string
  let pfOutput = '';
  for (let key in data) {
    if (data.hasOwnProperty(key) && data[key] !== '') {
      pfOutput += `${key}=${encodeURIComponent(data[key].toString().trim()).replace(/%20/g, '+')}&`;
    }
  }
  
  // Remove last ampersand
  let getString = pfOutput.slice(0, -1);
  
  // Add passphrase if exists
  if (passPhrase !== null) {
    getString += `&passphrase=${encodeURIComponent(passPhrase.trim()).replace(/%20/g, '+')}`;
  }
  
  // Create MD5 hash
  return md5(getString);
};

// Simple MD5 function (you might want to use a library like crypto-js)
const md5 = (string) => {
  // This is a simplified version - in production, use a proper MD5 library
  return btoa(string); // This is just for demo - replace with actual MD5
};

// Create payment data for PayFast
export const createPaymentData = (order, user) => {
  const { items, total, id: orderId } = order;
  
  const paymentData = {
    merchant_id: PAYFAST_CONFIG.merchantId,
    merchant_key: PAYFAST_CONFIG.merchantKey,
    return_url: PAYFAST_CONFIG.returnUrl,
    cancel_url: PAYFAST_CONFIG.cancelUrl,
    notify_url: PAYFAST_CONFIG.notifyUrl,
    name_first: user?.name?.split(' ')[0] || '',
    name_last: user?.name?.split(' ').slice(1).join(' ') || '',
    email_address: user?.email || '',
    cell_number: user?.phone || '',
    m_payment_id: orderId,
    amount: total.toFixed(2),
    item_name: `Order #${orderId} - ${items.length} items`,
    item_description: `Purchase from MultiRetailer - ${items.length} items`,
    custom_int1: orderId,
    custom_str1: JSON.stringify({
      userId: user?.id,
      retailer: 'multiretailer'
    })
  };

  // Generate signature
  paymentData.signature = generateSignature(paymentData, process.env.REACT_APP_PAYFAST_PASSPHRASE);

  return paymentData;
};

// Mock payment service for development
export const processPayment = async (order, user, paymentMethod) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock successful payment
  if (paymentMethod === 'card' || paymentMethod === 'payfast') {
    return {
      success: true,
      paymentId: `pay_${Date.now()}`,
      transactionId: `txn_${Math.random().toString(36).substr(2, 9)}`,
      amount: order.total,
      status: 'completed',
      timestamp: new Date().toISOString()
    };
  } else {
    throw new Error('Payment method not supported');
  }
};