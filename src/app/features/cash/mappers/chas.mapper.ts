import { CashSessionResponse, CashMovementResponse } from '../models/cash.dto';

import { CashSession } from '../models/cash.model';

import { CashMovement } from '../models/cash.model';

export class CashMapper {

    static toSession(
        response: CashSessionResponse
    ): CashSession {

        return {

            sessionId:
                response.session_id,

            openingBalance:
                response.opening_balance,

            closingBalance:
                response.closing_balance,

            totalBalance:
                response.total_balance,

            difference:
                response.difference,

            openedAt:
                response.opened_at,

            closedAt:
                response.closed_at

        };

    }

    static toMovement(
        response: CashMovementResponse
    ): CashMovement {

        return {

            movementId:
                response.movement_id,

            amount:
                response.amount,

            paymentType:
                response.payment_type,

            movementType:
                response.movement_type,

            createAt:
                response.create_at,

            sessionId:
                response.session_id

        };

    }

}