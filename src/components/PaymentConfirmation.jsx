import React from 'react';
import { useForm } from 'react-hook-form';

function PaymentConfirmation({ formData, onPrev }) {
  const { register, handleSubmit, watch } = useForm({
    defaultValues: formData,
  });

  const paymentMode = watch('paymentMode'); 

  const calculateFee = () => {
    let fee = formData.selectedCourses.length * 1000;
    if (formData.certification) {
      fee *= 0.9; 
    }
    return fee;
  };

  const onSubmit = (data) => {
    console.log('Form Submitted:', data);
    alert("Form Submitted!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Payment & Confirmation</h2>
      <div>
        <p>Total Course Fee: ₹{calculateFee()}</p>
      </div>
      <div>
        <label>Payment Mode:</label>
        <select {...register('paymentMode')}>
          <option value="">Select Payment Mode</option>
          <option value="Credit Card">Credit Card</option>
          <option value="UPI">UPI</option>
          <option value="Net Banking">Net Banking</option>
        </select>
      </div>
      {paymentMode === 'Credit Card' && (
        <div className="payment-details">
          <label>Card Number:</label>
          <input type="text" {...register('cardNumber')} placeholder="Enter your card number" />
          <label>Expiry Date:</label>
          <input type="text" {...register('expiryDate')} placeholder="MM/YY" />
          <label>CVV:</label>
          <input type="password" {...register('cvv')} placeholder="CVV" />
        </div>
      )}
      {paymentMode === 'UPI' && (
        <div className="payment-details">
          <label>UPI ID:</label>
          <input type="text" {...register('upiId')} placeholder="Enter your UPI ID" />
        </div>
      )}
      {paymentMode === 'Net Banking' && (
        <div className="payment-details">
          <label>Bank Name:</label>
          <input type="text" {...register('bankName')} placeholder="Enter your bank name" />
          <label>Account Number:</label>
          <input type="text" {...register('accountNumber')} placeholder="Enter your account number" />
        </div>
      )}
      <div className="confirm-payment">
        <input type="checkbox" {...register('confirmPayment')} />
        <span>I confirm that the payment details are correct.</span>
      </div>
      <div>
        <button type="button" onClick={onPrev} className="previous">Previous</button>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
}

export default PaymentConfirmation;