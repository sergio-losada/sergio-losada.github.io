import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { Language, LanguageService } from '../../services/language.service';

interface ProjectStat {
  value: string;
  label: string;
}

interface Project {
  title: string;
  company?: string;
  cssClass?: string;
  companyLogo?: string;
  description: string;
  features: string[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  mockupUrl?: string;
  stats?: ProjectStat[];
}

interface AdditionalProject {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}

interface ProjectsContent {
  sectionTitle: string;
  sectionSubtitle: string;
  featuresTitle: string;
  additionalTitle: string;
  codeLabel: string;
  mockupLabel: string;
  projects: Project[];
  additionalProjects: AdditionalProject[];
}

const PROJECTS_CONTENT: Record<Language, ProjectsContent> = {
  es: {
    sectionTitle: 'Proyectos Destacados',
    sectionSubtitle: 'Una selección de mis proyectos más relevantes',
    featuresTitle: 'Características principales:',
    additionalTitle: 'Otros Proyectos',
    codeLabel: 'Código',
    mockupLabel: 'Mockup del Proyecto',
    projects: [
      {
        title: 'Cremositos Gourmet',
        company: 'Cremositos Gourmet',
        cssClass: 'company-logo-small',
        companyLogo: 'assets/cremositos-logo.png',
        description: 'Aplicación móvil para descubrir los helados y tartas artesanales de Cremositos Gourmet y hacer pedidos desde el móvil.',
        features: [
          'Catálogo de helados y tartas artesanales',
          'Realización y repetición de pedidos desde la app',
          'Consulta del historial de pedidos y facturas',
          'Notificaciones de confirmación y avisos sobre los pedidos',
          'Acceso 24/7 para gestionar pedidos desde el móvil',
        ],
        technologies: ['Flutter', 'Supabase', 'REST API', 'Integraciones'],
        mockupUrl: 'assets/cremositos.png',
        demoUrl: 'https://apps.apple.com/es/app/cremositos-gourmet/id6832999366',
        stats: [
          { value: '100%', label: 'Sincronizada con Web' },
          { value: '99.9%', label: 'Uptime Android e iOS' },
          { value: '50+', label: 'Pedidos gestionados' },
        ],
      },
      // {
      //   title: 'Tiqe App',
      //   company: 'Proyecto Personal',
      //   cssClass: 'company-logo-short',
      //   companyLogo:
      //     'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/b8/e4/bf/b8e4bf28-c57a-8be4-50c7-046bc54496f3/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/434x0w.webp',
      //   description: 'Aplicación completa de gestión de gastos para pisos compartidos con dashboard analítico avanzado.',
      //   features: [
      //     'Gestión colaborativa de gastos',
      //     'Dashboard de análisis de datos',
      //     'Estadísticas de usuarios por ciudades',
      //     'Análisis de gastos más recurrentes',
      //     'Generación de reportes informativos',
      //     'Gestión de tickets de gastos',
      //   ],
      //   technologies: ['Angular', 'PHP Laravel', 'MySQL', 'TypeScript', 'REST API'],
      //   mockupUrl: 'assets/tiqe.jpg',
      //   demoUrl: 'https://tiqe.app/',
      //   stats: [
      //     { value: '300+', label: 'Usuarios activos' },
      //     { value: '3000+', label: 'Gastos registrados' },
      //     { value: '100+', label: 'Pisos gestionados' },
      //   ],
      // },
      {
        title: 'CloudPoint',
        company: 'CloudPoint',
        cssClass: 'company-logo-short',
        companyLogo: 'https://cloudpoint.es/assets/logo.png',
        description: 'Plataforma de gestión empresarial desarrollada con Go y Angular TypeScript, desplegada en AWS y en producción desde hace más de 3 años para centralizar operaciones clave desde móvil.',
        features: [
          'Facturación y presupuestos desde el móvil',
          'Clientes, stock y tarifas centralizados',
          'Control horario y gestión de citas',
          'Integraciones para distintas áreas del negocio',
          'Panel operativo simple y rápido',
        ],
        technologies: ['Go', 'Angular', 'TypeScript', 'AWS', 'REST API'],
        mockupUrl: 'https://cloudpoint.es/assets/banner.png',
        demoUrl: 'https://apps.apple.com/es/app/cloudpoint/id6798285786',
        stats: [
          { value: '100+', label: 'Usuarios activos' },
          { value: '3+', label: 'Años en funcionamiento' },
          { value: '15+', label: 'Integraciones clave' },
        ],
      },
      {
        title: 'Taxco App',
        company: 'Taxco Tortillería',
        cssClass: 'company-logo-short',
        companyLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT3vqX1zg3bd1FcBdwMBM-WkN0yGcChCX3jg&s',
        description: 'Aplicación móvil para que los clientes de Taxco Tortillería realicen pedidos de forma rápida, sencilla y segura desde su teléfono.',
        features: [
          'Realización de pedidos en segundos',
          'Consulta del historial de pedidos y facturas',
          'Exploración del catálogo de productos actualizado',
          'Acceso 24/7 para gestionar compras en cualquier momento',
          'Notificaciones automáticas del estado del pedido',
          'Repetición rápida de pedidos recurrentes',
        ],
        technologies: ['Flutter', 'TypeScript', 'Supabase', 'REST API'],
        mockupUrl: 'assets/taxco.png',
        demoUrl: 'https://apps.apple.com/es/app/taxco-tortiller%C3%ADa/id6753689525',
        stats: [
          { value: '50+', label: 'Clientes activos' },
          { value: '100+', label: 'Pedidos gestionados' },
          { value: '99.9%', label: 'Uptime Android e iOS' },
        ],
      },
    ],
    additionalProjects: [
      {
        title: 'Portfolio Personal',
        description: 'Página web personal desarrollada en Angular con diseño moderno y responsive.',
        technologies: ['Angular', 'TypeScript', 'SCSS', 'GitHub Pages'],
        githubUrl: 'https://github.com/sergio-losada/sergio-losada.github.io',
      },
      {
        title: 'Microservicio REST API',
        description: 'Arquitectura de microservicios con Spring Boot y contenedores Docker.',
        technologies: ['Java', 'Spring Boot', 'Docker', 'PostgreSQL', 'Jenkins'],
        githubUrl: 'https://github.com/sergio-losada/Java-Spring-MySQL',
      },
      {
        title: 'Grafos',
        description: 'Implementación en Java de teoría de grafos dirigidos, mediante un diccionario de adyacentes.',
        technologies: ['Java', 'Algorithms', 'Graphs', 'CRUD'],
        githubUrl: 'https://github.com/sergio-losada/Graphs',
      },
    ],
  },
  en: {
    sectionTitle: 'Featured Projects',
    sectionSubtitle: 'A selection of my most relevant projects',
    featuresTitle: 'Key features:',
    additionalTitle: 'Other Projects',
    codeLabel: 'Code',
    mockupLabel: 'Project Mockup',
    projects: [
      {
        title: 'Cremositos Gourmet',
        company: 'Cremositos Gourmet',
        cssClass: 'company-logo-small',
        companyLogo: 'assets/cremositos-logo.png',
        description: 'Mobile app for discovering Cremositos Gourmet’s artisanal ice cream and cakes and placing orders from your phone.',
        features: [
          'Artisanal ice cream and cake catalog',
          'Place and repeat orders from the app',
          'View order history and invoices',
          'Get order confirmations and updates',
          'Manage orders from your phone 24/7',
        ],
        technologies: ['Flutter', 'Supabase', 'REST API', 'Integrations'],
        mockupUrl: 'assets/cremositos.png',
        demoUrl: 'https://apps.apple.com/es/app/cremositos-gourmet/id6832999366',
        stats: [
          { value: '100%', label: 'Synced with the website' },
          { value: '99.9%', label: 'Android & iOS uptime' },
          { value: '50+', label: 'Orders managed' },
        ],
      },
      // {
      //   title: 'Tiqe App',
      //   company: 'Personal Project',
      //   cssClass: 'company-logo-short',
      //   companyLogo:
      //     'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/b8/e4/bf/b8e4bf28-c57a-8be4-50c7-046bc54496f3/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/434x0w.webp',
      //   description: 'End-to-end expense management app for shared flats, including an advanced analytics dashboard.',
      //   features: [
      //     'Collaborative expense management',
      //     'Data analytics dashboard',
      //     'City-based user statistics',
      //     'Recurring expense analysis',
      //     'Informative report generation',
      //     'Expense ticket management',
      //   ],
      //   technologies: ['Angular', 'PHP Laravel', 'MySQL', 'TypeScript', 'REST API'],
      //   mockupUrl: 'assets/tiqe.jpg',
      //   demoUrl: 'https://tiqe.app/',
      //   stats: [
      //     { value: '300+', label: 'Active users' },
      //     { value: '3000+', label: 'Logged expenses' },
      //     { value: '100+', label: 'Managed flats' },
      //   ],
      // },
      {
        title: 'CloudPoint',
        company: 'CloudPoint',
        cssClass: 'company-logo-short',
        companyLogo: 'https://cloudpoint.es/assets/logo.png',
        description: 'Business management platform built with Go and Angular TypeScript, deployed on AWS and running in production for more than 3 years to centralize key operations from mobile devices.',
        features: [
          'Mobile invoicing and quotes',
          'Centralized clients, stock, and pricing',
          'Time tracking and appointment management',
          'Integrations across key business workflows',
          'Simple and fast operations dashboard',
        ],
        technologies: ['Go', 'Angular', 'TypeScript', 'AWS', 'REST API'],
        mockupUrl: 'https://cloudpoint.es/assets/banner.png',
        demoUrl: 'https://apps.apple.com/es/app/cloudpoint/id6798285786',
        stats: [
          { value: '100+', label: 'Active users' },
          { value: '3+', label: 'Years in production' },
          { value: '15+', label: 'Key integrations' },
        ],
      },
      {
        title: 'Taxco App',
        company: 'Taxco Tortillería',
        cssClass: 'company-logo-short',
        companyLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT3vqX1zg3bd1FcBdwMBM-WkN0yGcChCX3jg&s',
        description: 'Mobile app that allows Taxco Tortillería customers to place orders quickly, easily, and securely from their phones.',
        features: [
          'Place orders in seconds',
          'Check order and invoice history',
          'Explore an up-to-date product catalog',
          '24/7 access to manage purchases anytime',
          'Notifications for order confirmations and updates',
          'Quick repeat for recurring orders',
        ],
        technologies: ['Flutter', 'TypeScript', 'Supabase', 'REST API'],
        mockupUrl: 'assets/taxco.png',
        demoUrl: 'https://apps.apple.com/es/app/taxco-tortiller%C3%ADa/id6753689525',
        stats: [
          { value: '50+', label: 'Active customers' },
          { value: '100+', label: 'Managed orders' },
          { value: '99.9%', label: 'Android & iOS uptime' },
        ],
      },
    ],
    additionalProjects: [
      {
        title: 'Personal Portfolio',
        description: 'Personal website built with Angular with a modern and responsive design.',
        technologies: ['Angular', 'TypeScript', 'SCSS', 'GitHub Pages'],
        githubUrl: 'https://github.com/sergio-losada/sergio-losada.github.io',
      },
      {
        title: 'REST API Microservice',
        description: 'Microservices architecture with Spring Boot and Docker containers.',
        technologies: ['Java', 'Spring Boot', 'Docker', 'PostgreSQL', 'Jenkins'],
        githubUrl: 'https://github.com/sergio-losada/Java-Spring-MySQL',
      },
      {
        title: 'Graphs',
        description: 'Java implementation of directed graph theory using an adjacency dictionary.',
        technologies: ['Java', 'Algorithms', 'Graphs', 'CRUD'],
        githubUrl: 'https://github.com/sergio-losada/Graphs',
      },
    ],
  },
};

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly content: ProjectsContent;

  constructor(private readonly languageService: LanguageService) {
    this.content = PROJECTS_CONTENT[this.languageService.language];
  }
}
