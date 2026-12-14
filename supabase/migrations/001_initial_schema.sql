-- ==============================================================================
-- MILITARY TECHNOLOGY PLATFORM - SUPABASE POSTGRESQL SCHEMA
-- Migration: 001_initial_schema.sql
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. User Profiles Table (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'student', 'instructor', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL,
    icon TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Category Translations Table (uz, en, ru)
CREATE TABLE IF NOT EXISTS public.category_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('uz', 'en', 'ru')),
    name TEXT NOT NULL,
    description TEXT,
    UNIQUE(category_id, locale)
);

-- 5. Equipment Master Table
CREATE TABLE IF NOT EXISTS public.equipment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
    slug TEXT NOT NULL UNIQUE,
    official_name TEXT NOT NULL,
    manufacturer TEXT NOT NULL,
    country_code VARCHAR(3) NOT NULL,
    year_introduced INT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'retired', 'prototype')),
    generation TEXT,
    image_url TEXT NOT NULL,
    specifications JSONB NOT NULL DEFAULT '{}'::jsonb,
    has_3d_model BOOLEAN NOT NULL DEFAULT FALSE,
    model_3d_url TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Equipment Translations Table
CREATE TABLE IF NOT EXISTS public.equipment_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID NOT NULL REFERENCES public.equipment(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('uz', 'en', 'ru')),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    history TEXT,
    technical_overview TEXT,
    UNIQUE(equipment_id, locale)
);

-- 7. Equipment Gallery Images Table
CREATE TABLE IF NOT EXISTS public.equipment_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID NOT NULL REFERENCES public.equipment(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    caption TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Equipment External Components Table
CREATE TABLE IF NOT EXISTS public.equipment_components (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID NOT NULL REFERENCES public.equipment(id) ON DELETE CASCADE,
    component_key TEXT NOT NULL,
    position_x FLOAT DEFAULT 0,
    position_y FLOAT DEFAULT 0,
    position_z FLOAT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.equipment_component_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    component_id UUID NOT NULL REFERENCES public.equipment_components(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('uz', 'en', 'ru')),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    UNIQUE(component_id, locale)
);

-- 9. Educational Lessons Table
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL DEFAULT 'chqbt',
    image_url TEXT,
    duration_minutes INT NOT NULL DEFAULT 30,
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    sort_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.lesson_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('uz', 'en', 'ru')),
    title TEXT NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    objectives TEXT[] DEFAULT ARRAY[]::TEXT[],
    UNIQUE(lesson_id, locale)
);

-- 10. Military Dictionary Terms Table
CREATE TABLE IF NOT EXISTS public.dictionary_terms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    letter CHAR(1) NOT NULL,
    category TEXT NOT NULL DEFAULT 'general',
    sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.dictionary_term_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    term_id UUID NOT NULL REFERENCES public.dictionary_terms(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('uz', 'en', 'ru')),
    term TEXT NOT NULL,
    definition TEXT NOT NULL,
    UNIQUE(term_id, locale)
);

-- 11. Interactive Quizzes and Questions
CREATE TABLE IF NOT EXISTS public.quizzes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT NOT NULL UNIQUE,
    topic TEXT NOT NULL DEFAULT 'general',
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quiz_id UUID REFERENCES public.quizzes(id) ON DELETE CASCADE,
    topic TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'medium',
    correct_answer_index INT NOT NULL CHECK (correct_answer_index >= 0),
    sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.quiz_question_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID NOT NULL REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('uz', 'en', 'ru')),
    question TEXT NOT NULL,
    options JSONB NOT NULL,
    explanation TEXT,
    UNIQUE(question_id, locale)
);

-- 12. User Favorites / Bookmarks
CREATE TABLE IF NOT EXISTS public.user_favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    equipment_id UUID NOT NULL REFERENCES public.equipment(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, equipment_id)
);

-- 13. Indexes for High Performance
CREATE INDEX IF NOT EXISTS idx_equipment_category ON public.equipment(category_id);
CREATE INDEX IF NOT EXISTS idx_equipment_country ON public.equipment(country_code);
CREATE INDEX IF NOT EXISTS idx_equipment_slug ON public.equipment(slug);
CREATE INDEX IF NOT EXISTS idx_equipment_translations_locale ON public.equipment_translations(locale);
CREATE INDEX IF NOT EXISTS idx_lessons_slug ON public.lessons(slug);

-- 14. Row Level Security (RLS) Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_favorites ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public categories are viewable by everyone" ON public.categories FOR SELECT USING (is_active = true);
CREATE POLICY "Public equipment is viewable by everyone" ON public.equipment FOR SELECT USING (true);
CREATE POLICY "Public equipment translations are viewable by everyone" ON public.equipment_translations FOR SELECT USING (true);
CREATE POLICY "Users can manage own favorites" ON public.user_favorites FOR ALL USING (auth.uid() = user_id);
