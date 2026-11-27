export interface CashSession {

    sessionId: number;

    openingBalance: number;

    closingBalance: number | null;

    totalBalance: number | null;

    difference: number | null;

    openedAt: string;

    closedAt: string | null;

}


export interface CashMovement {

    movementId: number;

    amount: number;

    paymentType: string;

    movementType: string

    createAt: string;

    sessionId: number;

}