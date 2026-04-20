declare namespace Master {

    interface MedicineForm{
        name : string;
        medicineTypeName? : string;
        medicineTypeId : number;
        brand : string;
        pricePerUnit : number;
        taxPercentage : number;
        stockQuantity : number;
        expiryDate : string;
        createdAt: string;
    }
    interface Medicine extends MedicineForm{
        id: number;
    }
}