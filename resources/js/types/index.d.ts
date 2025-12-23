import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon, Languages } from 'lucide-react';


export type PaginatedCollection<T> = {
    data: T[];
    links: {
        first : string | null;
        last : string | null;
        prev : string | null;
        next : string | null;
    };
    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        per_page: number;
        to: number | null;
        total: number;
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
    };
};

export interface Language {
    id: number;
    name: string;
    code: string;
}

export type BreadcrumbsCollection = {
    breadcrumbs: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
};


export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}
