"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ExcluirContaPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <main className="min-h-screen bg-black">
      <Header />

      <section className="relative py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Botão voltar */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para o site
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h1 className="text-4xl font-bold text-white">Exclusão de Conta</h1>
                <p className="text-gray-400 leading-relaxed">
                  Sentimos muito em vê-lo partir. Preencha o formulário ao lado para solicitar a exclusão da sua conta
                  do EscudoPro.
                </p>
                <div className="relative w-64 h-64">
                  <img
                    src="/security-icons-phishing-hacker-privacy-illustratio.jpg"
                    alt="Ícones de segurança"
                    className="w-full h-full object-contain opacity-50"
                  />
                </div>
              </div>

              <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
                <h2 className="text-2xl font-bold mb-6 text-[#d4a24a]">Formulário de Exclusão</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm text-white">
                      Primeiro nome
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="Insira seu primeiro nome"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="bg-black border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm text-white">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Insira seu email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-black border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm text-white">
                      Assunto
                    </Label>
                    <Input
                      id="subject"
                      placeholder="e.g., Exclusão de conta"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="bg-black border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm text-white">
                      Mensagem adicional
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Escreva aqui o motivo da exclusão (opcional)"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="bg-black border-gray-700 text-white placeholder:text-gray-500 resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-[#d4a24a] hover:bg-[#c49340] text-black font-bold py-6">
                    Enviar Solicitação
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
