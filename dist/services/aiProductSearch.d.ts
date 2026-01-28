interface ProductSearchResult {
    name: string;
    brand: string;
    description: string;
    images: string[];
    colors: string[];
    sizes: string[];
    category: string;
    subcategory?: string;
    suggestedPrice?: number;
}
export declare function searchProductWithAI(productName: string): Promise<ProductSearchResult>;
export declare function searchProductImages(productName: string): Promise<string[]>;
export {};
//# sourceMappingURL=aiProductSearch.d.ts.map