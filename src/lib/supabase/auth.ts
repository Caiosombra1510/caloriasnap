import { supabase } from './client'

export async function signUp(email: string, password: string, fullName: string) {
  try {
    // Criar usuário
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
    
    if (error) {
      console.error('Erro no signUp:', error)
      throw error
    }
    
    // Criar perfil do usuário
    if (data.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          full_name: fullName,
        })
      
      if (profileError) {
        console.error('Erro ao criar perfil:', profileError)
        // Não bloquear o cadastro se falhar ao criar perfil
      }
    }
    
    return data
  } catch (error) {
    console.error('Erro completo no signUp:', error)
    throw error
  }
}

export async function signIn(email: string, password: string) {
  try {
    console.log('Tentando fazer login com:', email)
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (error) {
      console.error('Erro de login do Supabase:', error)
      throw error
    }
    
    console.log('Login bem-sucedido:', data.user?.email)
    return data
  } catch (error) {
    console.error('Erro completo no signIn:', error)
    throw error
  }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) {
    console.error('Erro ao fazer logout:', error)
    throw error
  }
}

export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) {
    console.error('Erro ao obter usuário:', error)
  }
  return user
}

export async function getSession() {
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) {
    console.error('Erro ao obter sessão:', error)
  }
  return session
}
