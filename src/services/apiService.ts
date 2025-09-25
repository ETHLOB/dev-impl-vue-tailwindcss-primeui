import type { User, Post, Comment, Course } from '@/types'
import { API_CONFIG } from '@/constants'

class ApiService {
  private baseUrl = API_CONFIG.BASE_URL

  private async request<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error(`API Error for ${endpoint}:`, error)
      throw error
    }
  }

  // =============== USERS ===============
  
  async getUsers(): Promise<User[]> {
    const users = await this.request<any[]>(API_CONFIG.ENDPOINTS.USERS)
    
    // Transformar datos de JSONPlaceholder a nuestro formato
    return users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company,
      avatar: `https://i.pravatar.cc/150?u=${user.id}`,
      status: this.getRandomStatus(),
      role: this.getRandomRole(),
      createdAt: this.getRandomDate(),
      updatedAt: this.getRandomDate()
    }))
  }

  async getUser(id: number): Promise<User> {
    const user = await this.request<any>(`${API_CONFIG.ENDPOINTS.USERS}/${id}`)
    
    return {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company,
      avatar: `https://i.pravatar.cc/150?u=${user.id}`,
      status: this.getRandomStatus(),
      role: this.getRandomRole(),
      createdAt: this.getRandomDate(),
      updatedAt: this.getRandomDate()
    }
  }

  // =============== POSTS ===============
  
  async getPosts(): Promise<Post[]> {
    const posts = await this.request<any[]>(API_CONFIG.ENDPOINTS.POSTS)
    
    return posts.map(post => ({
      id: post.id,
      userId: post.userId,
      title: post.title,
      body: post.body,
      category: this.getRandomPostCategory(),
      tags: this.generateRandomTags(),
      status: Math.random() > 0.2 ? 'published' : 'draft',
      likes: Math.floor(Math.random() * 500),
      views: Math.floor(Math.random() * 2000) + 100,
      comments: [],
      createdAt: this.getRandomDate(),
      updatedAt: this.getRandomDate()
    }))
  }

  async getPost(id: number): Promise<Post> {
    const post = await this.request<any>(`${API_CONFIG.ENDPOINTS.POSTS}/${id}`)
    const comments = await this.getPostComments(id)
    
    return {
      id: post.id,
      userId: post.userId,
      title: post.title,
      body: post.body,
      category: this.getRandomPostCategory(),
      tags: this.generateRandomTags(),
      status: 'published',
      likes: Math.floor(Math.random() * 500),
      views: Math.floor(Math.random() * 2000) + 100,
      comments,
      createdAt: this.getRandomDate(),
      updatedAt: this.getRandomDate()
    }
  }

  async getPostComments(postId: number): Promise<Comment[]> {
    const comments = await this.request<any[]>(`${API_CONFIG.ENDPOINTS.POSTS}/${postId}/comments`)
    
    return comments.map(comment => ({
      id: comment.id,
      postId: comment.postId,
      name: comment.name,
      email: comment.email,
      body: comment.body,
      createdAt: this.getRandomDate(),
      updatedAt: this.getRandomDate()
    }))
  }

  // =============== COURSES (MOCK DATA) ===============
  
  async getCourses(): Promise<Course[]> {
    // Generar cursos mock ya que JSONPlaceholder no tiene cursos
    return this.generateMockCourses()
  }

  async getCourse(id: number): Promise<Course> {
    const courses = await this.getCourses()
    const course = courses.find(c => c.id === id)
    
    if (!course) {
      throw new Error(`Course with id ${id} not found`)
    }
    
    return course
  }

  // =============== HELPERS PRIVADOS ===============
  
  private getRandomStatus(): 'active' | 'inactive' | 'pending' {
    const statuses = ['active', 'inactive', 'pending'] as const
    return statuses[Math.floor(Math.random() * statuses.length)]
  }

  private getRandomRole(): 'admin' | 'instructor' | 'student' | 'guest' {
    const roles = ['admin', 'instructor', 'student', 'guest'] as const
    const weights = [0.05, 0.15, 0.7, 0.1] // Probabilidades
    
    const random = Math.random()
    let sum = 0
    
    for (let i = 0; i < roles.length; i++) {
      sum += weights[i]
      if (random < sum) {
        return roles[i]
      }
    }
    
    return 'student'
  }

  private getRandomPostCategory(): 'tutorial' | 'news' | 'announcement' | 'discussion' {
    const categories = ['tutorial', 'news', 'announcement', 'discussion'] as const
    return categories[Math.floor(Math.random() * categories.length)]
  }

  private generateRandomTags(): string[] {
    const allTags = [
      'javascript', 'typescript', 'vue', 'react', 'angular',
      'frontend', 'backend', 'fullstack', 'mobile', 'web',
      'tutorial', 'guia', 'avanzado', 'principiante', 'intermedio'
    ]
    
    const count = Math.floor(Math.random() * 4) + 1
    const shuffled = allTags.sort(() => 0.5 - Math.random())
    return shuffled.slice(0, count)
  }

  private getRandomDate(): string {
    const now = new Date()
    const pastDate = new Date(now.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000)
    return pastDate.toISOString()
  }

  private generateMockCourses(): Course[] {
    const courseTemplates = [
      {
        title: 'Vue.js Fundamentals',
        category: 'programming' as const,
        level: 'beginner' as const,
        instructor: 'Ana García'
      },
      {
        title: 'Advanced TypeScript',
        category: 'programming' as const,
        level: 'advanced' as const,
        instructor: 'Carlos López'
      },
      {
        title: 'UI/UX Design Principles',
        category: 'design' as const,
        level: 'intermediate' as const,
        instructor: 'María Rodríguez'
      },
      {
        title: 'Digital Marketing Strategy',
        category: 'marketing' as const,
        level: 'beginner' as const,
        instructor: 'José Martínez'
      },
      {
        title: 'Data Science with Python',
        category: 'data-science' as const,
        level: 'intermediate' as const,
        instructor: 'Luis Fernández'
      },
      {
        title: 'Business Analytics',
        category: 'business' as const,
        level: 'advanced' as const,
        instructor: 'Carmen Díaz'
      }
    ]

    return courseTemplates.map((template, index) => ({
      id: index + 1,
      title: template.title,
      description: `Curso completo de ${template.title}. Aprende desde los conceptos básicos hasta técnicas avanzadas.`,
      instructor: template.instructor,
      duration: Math.floor(Math.random() * 480) + 120, // 2-10 horas
      level: template.level,
      category: template.category,
      thumbnail: `https://picsum.photos/400/225?random=${index + 1}`,
      price: Math.floor(Math.random() * 200) + 50,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0-5.0
      studentsCount: Math.floor(Math.random() * 5000) + 100,
      tags: this.generateRandomTags(),
      status: Math.random() > 0.1 ? 'published' : 'draft',
      lessons: this.generateMockLessons(Math.floor(Math.random() * 15) + 5),
      createdAt: this.getRandomDate(),
      updatedAt: this.getRandomDate()
    }))
  }

  private generateMockLessons(count: number) {
    const lessonTypes = ['video', 'article', 'quiz', 'project'] as const
    
    return Array.from({ length: count }, (_, index) => ({
      id: index + 1,
      title: `Lección ${index + 1}: Conceptos fundamentales`,
      description: 'Descripción de la lección',
      duration: Math.floor(Math.random() * 45) + 10,
      videoUrl: Math.random() > 0.3 ? 'https://www.youtube.com/embed/dQw4w9WgXcQ' : undefined,
      type: lessonTypes[Math.floor(Math.random() * lessonTypes.length)],
      order: index + 1
    }))
  }
}

export const apiService = new ApiService()