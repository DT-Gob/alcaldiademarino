// src/app/api/noticias/buscar/route.ts
import { NextResponse } from 'next/server';
import { searchNoticias } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
  }

  try {
    const noticias = await searchNoticias(query);
    return NextResponse.json(noticias);
  } catch (error) {
    console.error('❌ Error en la API de búsqueda de noticias:', error);
    return NextResponse.json({ error: 'Error al buscar noticias' }, { status: 500 });
  }
}
