import React from 'react';
import { useForm } from 'react-hook-form';
import { createProduct } from '../../api/product.api';
import { useNavigate } from 'react-router-dom';

type Form = { name: string; description: string; price: number; stock: number; categoryId: string; image?: FileList };

export default function ProductCreate() {
  const { register, handleSubmit } = useForm<Form>();
  const nav = useNavigate();

  const onSubmit = async (data: Form) => {
    try {
      const form = new FormData();
      form.append('name', data.name);
      form.append('description', data.description);
      form.append('price', String(data.price));
      form.append('stock', String(data.stock));
      form.append('categoryId', data.categoryId);
      if (data.image && data.image[0]) form.append('image', data.image[0]);

      await createProduct(form);
      nav('/seller/my-products');
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} placeholder="Name" />
      <textarea {...register('description')} placeholder="Description" />
      <input type="number" step="0.01" {...register('price', { valueAsNumber: true })} placeholder="Price" />
      <input type="number" {...register('stock', { valueAsNumber: true })} placeholder="Stock" />
      <input {...register('categoryId')} placeholder="Category ID" />
      <input type="file" {...register('image')} />
      <button type="submit">Create</button>
    </form>
  );
}
