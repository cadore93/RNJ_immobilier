"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, Loader2, CheckCircle, AlertCircle } from "lucide-react"

interface FormStatus {
  type: "idle" | "loading" | "success" | "error"
  message: string
}

export function ContactForm() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
    message: "",
  })
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ type: "loading", message: "" })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setStatus({ type: "success", message: result.message })
        setFormData({ nom: "", email: "", telephone: "", adresse: "", message: "" })
      } else {
        setStatus({ type: "error", message: result.error })
      }
    } catch {
      setStatus({ type: "error", message: "Une erreur est survenue. Veuillez réessayer." })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Success Message */}
      {status.type === "success" && (
        <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 text-green-400">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{status.message}</p>
        </div>
      )}

      {/* Error Message */}
      {status.type === "error" && (
        <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 text-red-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{status.message}</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="nom" className="text-white font-medium">
            Nom complet *
          </Label>
          <Input
            id="nom"
            name="nom"
            placeholder="Jean Dupont"
            value={formData.nom}
            onChange={handleChange}
            required
            disabled={status.type === "loading"}
            className="bg-[#1a1a1a] border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] transition-all duration-300 disabled:opacity-50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-white font-medium">
            Courriel *
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jean@exemple.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={status.type === "loading"}
            className="bg-[#1a1a1a] border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] transition-all duration-300 disabled:opacity-50"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="telephone" className="text-white font-medium">
            Téléphone *
          </Label>
          <Input
            id="telephone"
            name="telephone"
            type="tel"
            placeholder="(450) 555-0123"
            value={formData.telephone}
            onChange={handleChange}
            required
            disabled={status.type === "loading"}
            className="bg-[#1a1a1a] border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] transition-all duration-300 disabled:opacity-50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="adresse" className="text-white font-medium">
            Adresse de l'immeuble
          </Label>
          <Input
            id="adresse"
            name="adresse"
            placeholder="123 Rue Principale, Laval"
            value={formData.adresse}
            onChange={handleChange}
            disabled={status.type === "loading"}
            className="bg-[#1a1a1a] border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] transition-all duration-300 disabled:opacity-50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-white font-medium">
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Décrivez brièvement votre propriété et vos besoins..."
          rows={5}
          value={formData.message}
          onChange={handleChange}
          disabled={status.type === "loading"}
          className="bg-[#1a1a1a] border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] resize-none transition-all duration-300 disabled:opacity-50"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={status.type === "loading"}
        className="w-full btn-gold text-white font-medium py-6 text-base border-0 disabled:opacity-70"
      >
        {status.type === "loading" ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            Obtenir mon estimation gratuite
          </>
        )}
      </Button>

      <p className="text-center text-sm text-white/40">
        En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe.
      </p>
    </form>
  )
}
