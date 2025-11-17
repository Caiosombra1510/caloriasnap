"use client"

import { useState } from "react"
import { Camera, TrendingUp, Droplet, Activity, Users, BarChart3, Upload, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CaloriaSnap() {
  const [caloriesConsumed, setCaloriesConsumed] = useState(1450)
  const [caloriesGoal] = useState(2000)
  const [waterIntake, setWaterIntake] = useState(6)
  const [waterGoal] = useState(8)
  const [macros, setMacros] = useState({
    carbs: { consumed: 180, goal: 250 },
    protein: { consumed: 95, goal: 150 },
    fat: { consumed: 45, goal: 65 }
  })

  const caloriesPercentage = (caloriesConsumed / caloriesGoal) * 100
  const waterPercentage = (waterIntake / waterGoal) * 100

  const recentMeals = [
    { name: "Café da Manhã", calories: 420, time: "08:30", image: "🥐" },
    { name: "Almoço", calories: 680, time: "12:45", image: "🍽️" },
    { name: "Lanche", calories: 350, time: "16:00", image: "🥗" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-xl">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                CaloriaSnap
              </h1>
            </div>
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
              Premium
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section - Scan Food */}
        <Card className="mb-8 border-2 border-dashed border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50 hover:border-emerald-400 transition-all duration-300">
          <CardContent className="p-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-full">
                <Camera className="w-12 h-12 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Tire uma Foto da sua Refeição
                </h2>
                <p className="text-gray-600 mb-6">
                  Análise nutricional instantânea com IA
                </p>
              </div>
              <div className="flex gap-3">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
                  <Camera className="w-5 h-5 mr-2" />
                  Tirar Foto
                </Button>
                <Button size="lg" variant="outline" className="border-emerald-300 text-emerald-700 hover:bg-emerald-50">
                  <Upload className="w-5 h-5 mr-2" />
                  Upload
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Calories Card */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-700">
                <TrendingUp className="w-5 h-5" />
                Calorias
              </CardTitle>
              <CardDescription>Meta diária</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-4xl font-bold text-gray-900">{caloriesConsumed}</p>
                    <p className="text-sm text-gray-600">de {caloriesGoal} kcal</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-emerald-600">
                      {caloriesGoal - caloriesConsumed}
                    </p>
                    <p className="text-xs text-gray-600">restantes</p>
                  </div>
                </div>
                <Progress value={caloriesPercentage} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Water Card */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-600">
                <Droplet className="w-5 h-5" />
                Hidratação
              </CardTitle>
              <CardDescription>Copos de água</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-4xl font-bold text-gray-900">{waterIntake}</p>
                    <p className="text-sm text-gray-600">de {waterGoal} copos</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setWaterIntake(prev => Math.min(prev + 1, waterGoal))}
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <Progress value={waterPercentage} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Activity Card */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-600">
                <Activity className="w-5 h-5" />
                Atividades
              </CardTitle>
              <CardDescription>Calorias queimadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-4xl font-bold text-gray-900">320</p>
                  <p className="text-sm text-gray-600">kcal queimadas</p>
                </div>
                <Button variant="outline" className="w-full border-orange-300 text-orange-700 hover:bg-orange-50">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Exercício
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="meals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="meals">Refeições</TabsTrigger>
            <TabsTrigger value="macros">Macronutrientes</TabsTrigger>
            <TabsTrigger value="progress">Progresso</TabsTrigger>
          </TabsList>

          {/* Meals Tab */}
          <TabsContent value="meals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Refeições de Hoje</CardTitle>
                <CardDescription>Histórico do seu consumo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentMeals.map((meal, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">{meal.image}</div>
                        <div>
                          <p className="font-semibold text-gray-900">{meal.name}</p>
                          <p className="text-sm text-gray-600">{meal.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-emerald-600">{meal.calories}</p>
                        <p className="text-xs text-gray-600">kcal</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full border-emerald-300 text-emerald-700 hover:bg-emerald-50">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Refeição Manual
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Macros Tab */}
          <TabsContent value="macros" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Carbs */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-amber-600">Carboidratos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-bold text-gray-900">{macros.carbs.consumed}g</p>
                        <p className="text-sm text-gray-600">de {macros.carbs.goal}g</p>
                      </div>
                    </div>
                    <Progress value={(macros.carbs.consumed / macros.carbs.goal) * 100} className="h-3" />
                  </div>
                </CardContent>
              </Card>

              {/* Protein */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600">Proteínas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-bold text-gray-900">{macros.protein.consumed}g</p>
                        <p className="text-sm text-gray-600">de {macros.protein.goal}g</p>
                      </div>
                    </div>
                    <Progress value={(macros.protein.consumed / macros.protein.goal) * 100} className="h-3" />
                  </div>
                </CardContent>
              </Card>

              {/* Fat */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-purple-600">Gorduras</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-bold text-gray-900">{macros.fat.consumed}g</p>
                        <p className="text-sm text-gray-600">de {macros.fat.goal}g</p>
                      </div>
                    </div>
                    <Progress value={(macros.fat.consumed / macros.fat.goal) * 100} className="h-3" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-emerald-600" />
                  Seu Progresso
                </CardTitle>
                <CardDescription>Análise semanal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-emerald-50 rounded-lg">
                      <p className="text-2xl font-bold text-emerald-600">7</p>
                      <p className="text-sm text-gray-600">dias consecutivos</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">14.2k</p>
                      <p className="text-sm text-gray-600">kcal consumidas</p>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600">2.1k</p>
                      <p className="text-sm text-gray-600">kcal queimadas</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">-1.2kg</p>
                      <p className="text-sm text-gray-600">esta semana</p>
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                    <p className="text-center text-gray-700 mb-4">
                      🎉 Parabéns! Você está no caminho certo para atingir suas metas!
                    </p>
                    <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
                      Ver Relatório Completo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Community Section */}
        <Card className="mt-8 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-700">
              <Users className="w-5 h-5" />
              Comunidade CaloriaSnap
            </CardTitle>
            <CardDescription>Conecte-se com outros usuários</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-50">
                Participar de Grupos
              </Button>
              <Button variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-50">
                Compartilhar Conquistas
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Premium CTA */}
        <Card className="mt-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Desbloqueie Todo o Potencial</h3>
            <p className="text-emerald-100 mb-6">
              Análise detalhada de micronutrientes, receitas exclusivas e muito mais
            </p>
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              Experimentar Premium Grátis
            </Button>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">© 2024 CaloriaSnap. Todos os direitos reservados.</p>
            <div className="flex justify-center gap-4">
              <a href="#" className="hover:text-emerald-600 transition-colors">Política de Privacidade</a>
              <span>•</span>
              <a href="#" className="hover:text-emerald-600 transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
