export declare const forecastSales: (historicalData: {
    date: string;
    sales: number;
}[], daysToForecast?: number) => {
    date: string;
    sales: number;
    isForecast: boolean;
}[];
export declare const calculateTrend: (data: number[]) => {
    direction: "up" | "down" | "stable";
    strength: number;
};
export declare const predictCLV: (avgOrderValue: number, purchaseFrequency: number, customerLifespan?: number) => number;
export declare const segmentCustomers: (customers: Array<{
    id: string;
    lastPurchaseDays: number;
    totalOrders: number;
    totalSpent: number;
}>) => {
    segment: string;
    rfmScore: number;
    id: string;
    lastPurchaseDays: number;
    totalOrders: number;
    totalSpent: number;
}[];
export declare const getBundleRecommendations: (orders: Array<{
    items: any[];
}>) => {
    products: string[];
    frequency: number;
    confidence: number;
}[];
export declare const getRecommendationsForProducts: (orders: Array<{
    items: any[];
}>, targetProductIds: string[]) => {
    productId: string;
    frequency: number;
}[];
export declare const calculateCohorts: (users: Array<{
    id: string;
    createdAt: Date;
}>, orders: Array<{
    userId: string;
    createdAt: Date;
}>) => {
    cohort: string;
    size: number;
    retention: number[];
}[];
//# sourceMappingURL=analytics.d.ts.map