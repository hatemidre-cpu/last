export declare class InventoryService {
    /**
     * Check for low stock items and return them
     */
    getLowStockItems(): Promise<{
        id: string;
        name: string;
        image: string;
        stock: number;
        lowStockThreshold: number;
    }[]>;
    /**
     * Update stock for a product and trigger alert if low
     */
    updateStock(productId: string, quantityChange: number): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        brand: string;
        images: string | null;
        colors: string | null;
        sizes: string | null;
        category: string;
        subcategory: string | null;
        price: number;
        image: string;
        bgColor: string;
        inStock: boolean;
        stock: number;
        lowStockThreshold: number;
        isOnSale: boolean;
        salePrice: number | null;
    }>;
    /**
     * Check single product and send alert if needed
     */
    checkAndAlert(product: any): Promise<void>;
    /**
     * Predict inventory depletion based on sales history
     */
    getInventoryPredictions(daysOfHistory?: number): Promise<{
        totalSold: number;
        dailyVelocity: number;
        daysRemaining: number;
        riskLevel: string;
        id: string;
        name: string;
        image: string;
        stock: number;
    }[]>;
    /**
     * Identify dead stock (products with stock > 0 but no sales in X days)
     */
    getDeadStock(daysThreshold?: number): Promise<{
        value: number;
        daysInactive: number;
        id: string;
        name: string;
        price: number;
        image: string;
        stock: number;
    }[]>;
    /**
     * Calculate total inventory valuation
     */
    getInventoryValuation(): Promise<{
        totalValue: number;
        totalItems: number;
        skuCount: number;
    }>;
}
export declare const inventoryService: InventoryService;
//# sourceMappingURL=inventoryService.d.ts.map