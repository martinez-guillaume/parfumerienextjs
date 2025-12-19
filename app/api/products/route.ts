// // ✅ Ce code s'exécute UNIQUEMENT sur le serveur Vercel
// import { NextResponse } from 'next/server';

// // GET /api/products
// export async function GET(request: Request) {
//   // Accès direct à la DB - Code sécurisé côté serveur
//   const products = await prisma.product.findMany({
//     where: { active: true }
//   });
  
//   return NextResponse.json(products);
// }

// // POST /api/products
// export async function POST(request: Request) {
//   const body = await request.json();
  
//   // Validation côté serveur
//   const product = await prisma.product.create({
//     data: body
//   });
  
//   return NextResponse.json(product);
// }

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, products: [] });
}
