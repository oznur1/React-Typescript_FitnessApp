import React, { useState, ChangeEvent } from 'react'
import Input from '../../components/form/ınput'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Link } from 'react-router-dom'


interface LoginFormData {
  email: string
  password: string
}

const Login: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (): void => {
    const { email, password } = formData

    if (!email || !password) {
      toast.error('Email ve şifre zorunludur')
      return
    }

    if (password.length < 6) {
      toast.warning('Şifre en az 6 karakter olmalı')
      return
    }

    toast.success('Giriş başarılı 🎉')
    console.log(formData)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Giriş Yap
        </h2>

        <div className="space-y-4">
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
          />

          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Giriş Yap
        </button>

        <p className="text-sm text-center text-gray-500 mt-4">
          Hesabın yok mu?{' '}
          <Link to="/register" className="text-green-600 cursor-pointer hover:underline">
            Kayıt ol
          </Link>
        </p>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        pauseOnHover
        draggable
      />
    </div>
  )
}

export default Login
