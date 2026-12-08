import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "AfroBella",
  "description": "Tratamientos Ponto liberados y gorros de satín doble capa anti-frizz",
  "avatarUrl": "/media/vendors/afrobella/avatar.webp",
  "whatsappPhone": "+573128752122",
  "email": "afrobella@gatocolectivo.com",
  "ciudad": "Alameda & Granada, Cali",
  "subdomain": "afrobella",
  "customDomain": "afrobella.local",
  "briefAnswers": {
    "instagram": "@afrobella"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "afrobella-1",
    "title": "Kit de Definición & Nutrición Capilar Anti-Frizz",
    "priceCents": 6500000,
    "slug": "kit-de-definicion-nutricion-capilar-anti-frizz",
    "description": "Kit de Definición & Nutrición Capilar Anti-Frizz — $65.000 COP",
    "category": "Gorros de Satín & Cuidado Afro",
    "photos": [
      {
        "url": "/media/vendors/afrobella/crema-ponto-fullhd.webp"
      }
    ]
  },
  {
    "id": "afrobella-2",
    "title": "Tratamiento Crema Ponto Full HD Azul (1000g)",
    "priceCents": 3950000,
    "slug": "tratamiento-crema-ponto-full-hd-azul-1000g",
    "description": "Tratamiento Crema Ponto Full HD Azul (1000g) — $39.500 COP",
    "category": "Gorros de Satín & Cuidado Afro",
    "photos": [
      {
        "url": "/media/vendors/afrobella/gorro-satin-antifrizz.webp"
      }
    ]
  },
  {
    "id": "afrobella-3",
    "title": "Gorro de Satín Doble Capa Anti-Frizz Reversible",
    "priceCents": 2000000,
    "slug": "gorro-de-satin-doble-capa-anti-frizz-reversible",
    "description": "Gorro de Satín Doble Capa Anti-Frizz Reversible — $20.000 COP",
    "category": "Gorros de Satín & Cuidado Afro",
    "photos": [
      {
        "url": "/media/vendors/afrobella/kit-definicion-rizos.webp"
      }
    ]
  }
];
