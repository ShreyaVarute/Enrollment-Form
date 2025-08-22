import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  fullName: yup.string().matches(/^[A-Za-z\s]+$/, 'Only alphabets allowed').required('Full Name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  rollNumber: yup.string().required('Roll Number is required'),
  phoneNumber: yup.string().matches(/^[0-9]{10}$/, 'Phone number must be 10 digits').required('Phone Number is required'),
}).required();

function StudentInfo({ formData, onNext, onChange }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: formData,
  });

  const onSubmit = (data) => {
    onNext(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Student Information</h2>
      <div>
        <label>Full Name:</label>
        <input {...register('fullName')} />
        <p>{errors.fullName?.message}</p>
      </div>
      <div>
        <label>Email:</label>
        <input {...register('email')} />
        <p>{errors.email?.message}</p>
      </div>
      <div>
        <label>University Roll Number:</label>
        <input {...register('rollNumber')} />
        <p>{errors.rollNumber?.message}</p>
      </div>
      <div>
        <label>Phone Number:</label>
        <input {...register('phoneNumber')} />
        <p>{errors.phoneNumber?.message}</p>
      </div>
      <button type="next" className="next">Next</button>
    </form>
  );
}

export default StudentInfo;