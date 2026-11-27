export interface CashSessionResponse {

    session_id: number;

    opening_balance: number;

    closing_balance: number | null;

    total_balance: number;

    difference: number;

    opened_at: string;

    closed_at: string | null;

}

export interface CashMovementResponse {

    movement_id: number;

    amount: number;

    payment_type: string;

    movement_type: string;

    create_at: string;

    session_id: number;

}