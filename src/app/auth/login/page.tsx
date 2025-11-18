"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Camera, Mail, Lock, Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { signIn } from "@/lib/supabase/auth"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    console.log('Iniciando processo de login...')

    try {
      const result = await signIn(email, password)
      
      if (result?.user) {
        console.log('Login bem-sucedido, redirecionando...')
        toast.success("Login realizado com sucesso!")
        router.push("/")
        router.refresh()
      }
    } catch (error: any) {
      console.error('Erro capturado no handleLogin:', error)
      
      let errorMessage = "Erro ao fazer login. Verifique suas credenciais."
      
      // Mensagens de erro mais específicas baseadas no código de erro
      if (error.message?.includes("Invalid login credentials") || error.message?.includes("Invalid")) {
        errorMessage = "Email ou senha incorretos. Verifique suas credenciais e tente novamente."
      } else if (error.message?.includes("Email not confirmed")) {
        errorMessage = "Por favor, confirme seu email antes de fazer login. Verifique sua caixa de entrada."
      } else if (error.message?.includes("User not found")) {
        errorMessage = "Usuário não encontrado. Crie uma conta primeiro."
      } else if (error.message?.includes("Too many requests")) {
        errorMessage = "Muitas tentativas de login. Aguarde alguns minutos e tente novamente."
      } else if (error.message?.includes("Network")) {
        errorMessage = "Erro de conexão. Verifique sua internet e tente novamente."
      } else if (error.message) {
        errorMessage = error.message
      }
      
      // Verificar se as credenciais do Supabase estão configuradas
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        errorMessage = "⚠️ Credenciais do Supabase não configuradas. Configure suas variáveis de ambiente."
      }
      
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-purple-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-black/50 border-purple-900/30">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-3 rounded-xl">
              <Camera className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Bem-vindo ao CaloriaSnap
          </CardTitle>
          <CardDescription className="text-gray-400">
            Entre com sua conta para continuar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-10 bg-gray-900/50 border-purple-900/30 text-white placeholder:text-gray-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-10 bg-gray-900/50 border-purple-900/30 text-white placeholder:text-gray-500"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Entrando...
                </>
              ) : (
                "Entrar"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-400">Não tem uma conta? </span>
            <Link href="/auth/signup" className="text-purple-400 hover:text-purple-300 font-semibold">
              Cadastre-se
            </Link>
          </div>

          <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-xs text-blue-400 text-center">
              💡 Dica: Certifique-se de ter criado uma conta primeiro e use as mesmas credenciais
            </p>
          </div>

          <div className="mt-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <p className="text-xs text-yellow-400 text-center">
              ⚠️ Abra o Console do navegador (F12) para ver logs detalhados de autenticação
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
