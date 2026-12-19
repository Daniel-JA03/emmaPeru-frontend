import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NewsArticle {
  id: string;
  category: 'Reglamento' | 'Eventos' | 'Comunidad' | 'Técnica';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  content: string[];
  relatedRoute?: {
    label: string;
    route: string;
  };
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './news.html',
  styleUrl: './news.scss',
})
export class News {
  selectedCategory = signal<string>('all');
  searchQuery = signal<string>('');
  selectedArticle = signal<NewsArticle | null>(null);

  categories = ['all', 'Reglamento', 'Eventos', 'Comunidad', 'Técnica'];

  articles: NewsArticle[] = [
    {
      id: 'reglamento-oficial-emma-2026',
      category: 'Reglamento',
      date: '10 Dic, 2026',
      readTime: '4 min de lectura',
      title: 'Publicación oficial del Reglamento EMMA 2026–2027 y Manuales de Jueces en Español',
      excerpt:
        'Ya se encuentran disponibles los 6 documentos oficiales de la temporada 2026–2027 para competidores, talleres instaladores y jueces certificados de EMMA Perú.',
      image: '/images/noticia-1.jpg',
      featured: true,
      content: [
        'EMMA Perú pone a disposición de toda la comunidad nacional de Car Audio el Reglamento General de Competición 2026 (EMMA Rulebook 2026) junto con los cinco Libros de Jueces oficiales traducidos al español: Sound Quality (SQ), Instalación, ESPL/ESQL, Multimedia y Tuning.',
        'Esta actualización internacional mantiene la estructura de divisiones Entry, Skilled, Master y Expert, incorporando precisiones clave en seguridad eléctrica, conservación de sensores OEM del vehículo y el nuevo repertorio oficial de pistas de evaluación 2026.',
        'Todos los competidores inscritos en las fechas nacionales deberán presentar su proyecto cumpliendo estas bases técnicas desde la apertura de temporada.',
      ],
      relatedRoute: {
        label: 'Consultar Reglamento y PDFs 2026',
        route: '/competition/rules',
      },
    },
    {
      id: 'apertura-inscripciones-lima-2027',
      category: 'Eventos',
      date: '04 Dic, 2026',
      readTime: '3 min de lectura',
      title: 'Abiertas las inscripciones para el Season Opener Lima 2027 en Costa Verde',
      excerpt:
        'Asegura tu cupo en la primera fecha puntuable del campeonato nacional con juzgamiento oficial en SQ, Instalación, ESPL/ESQL y Multimedia.',
      image: '/images/hero-1.avif',
      content: [
        'La primera parada oficial de la temporada 2026–2027 se disputará el domingo 24 de enero en la Explanada Costa Verde de Magdalena del Mar, Lima.',
        'Los cupos por categoría son limitados para garantizar el tiempo reglamentario de escucha crítica e inspección técnica de cada vehículo por parte del panel de jueces.',
        'Recuerda revisar el libro de instalación y verificar la protección por fusibles antes de tu ingreso a pista.',
      ],
      relatedRoute: {
        label: 'Ir al formulario de inscripción',
        route: '/competition/inscription',
      },
    },
    {
      id: 'alianza-talleres-instaladores-peru',
      category: 'Comunidad',
      date: '25 Nov, 2026',
      readTime: '3 min de lectura',
      title: 'Red Oficial de Talleres e Instaladores Certificados EMMA Perú',
      excerpt:
        'Conoce los beneficios de pertenecer a la red oficial de tiendas especializadas, preparadores y competidores activos a nivel nacional.',
      image: '/images/noticia-2.jpg',
      content: [
        'Con el objetivo de elevar el estándar profesional del audio automotriz en el Perú, EMMA Perú consolida su directorio oficial de miembros, talleres instaladores y distribuidores autorizados.',
        'Formar parte de la membresía oficial brinda acceso prioritario a seminarios técnicos, actualización normativa internacional, presencia institucional en eventos y respaldo en competencias oficiales.',
      ],
      relatedRoute: {
        label: 'Explorar Sección de Miembros',
        route: '/members',
      },
    },
    {
      id: 'guia-seguridad-electrica-inspeccion',
      category: 'Técnica',
      date: '18 Nov, 2026',
      readTime: '5 min de lectura',
      title: '5 puntos críticos que revisan los jueces de Instalación antes de encender el sistema',
      excerpt:
        'Repasa los requisitos indispensables de fusibles, calibre de cableado, sujeción de baterías y anclaje de equipos para evitar penalizaciones.',
      image: '/images/noticia-3.jpg',
      content: [
        'En toda competencia oficial EMMA, la seguridad del vehículo y de sus ocupantes tiene prioridad absoluta antes de iniciar cualquier prueba acústica.',
        'Entre los puntos principales destacan: fusible principal ubicado a no más de 40 cm del borne positivo de la batería, protección mecánica en pasamuros metálicos, correcta fijación de amplificadores y cajas acústicas, y diagramas eléctricos claros en el libro de presentación.',
        'Una instalación ordenada y segura no solo evita descuentos de puntaje, sino que demuestra el nivel profesional del instalador.',
      ],
      relatedRoute: {
        label: 'Ver criterios de Instalación 2026',
        route: '/competition/rules',
      },
    },
    {
      id: 'cronograma-regional-arequipa-trujillo',
      category: 'Eventos',
      date: '09 Nov, 2026',
      readTime: '3 min de lectura',
      title: 'Descentralización nacional: Arequipa y Trujillo confirmadas en el calendario 2027',
      excerpt:
        'El campeonato llevará el juzgamiento oficial EMMA al sur y norte del país con fechas clasificatorias hacia la Gran Final Nacional.',
      image: '/images/hero-2.avif',
      content: [
        'El equipo organizador de EMMA Perú confirmó las sedes regionales para febrero en Arequipa y marzo en Trujillo, permitiendo que competidores de todo el país sumen puntos oficiales sin necesidad de trasladarse únicamente a la capital.',
        'Los mejores puntajes de cada parada regional obtendrán clasificación directa a la Gran Final Nacional en Lima.',
      ],
      relatedRoute: {
        label: 'Ver Calendario Completo',
        route: '/competition/calendar',
      },
    },
  ];

  filteredArticles = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.articles.filter((article) => {
      const matchesCategory = category === 'all' || article.category === category;
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  onSearch(value: string) {
    this.searchQuery.set(value);
  }

  openArticle(article: NewsArticle) {
    this.selectedArticle.set(article);
    document.body.style.overflow = 'hidden';
  }

  closeArticle() {
    this.selectedArticle.set(null);
    document.body.style.overflow = '';
  }
}
