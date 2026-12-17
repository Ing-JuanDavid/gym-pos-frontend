import {
    Injectable,
    inject
} from '@angular/core';

import {
    HttpClient
} from '@angular/common/http';

import {
    map
} from 'rxjs';

import { CashMapper } from '../mappers/chas.mapper';


import { CashSession } from '../models/cash.model';

import { Observable } from 'rxjs';

import {
    CashSessionResponse,
    CashMovementResponse
} from '../models/cash.dto';

@Injectable({
    providedIn: 'root'
})
export class CashService {

    private readonly http =
        inject(HttpClient);

    private readonly apiUrl =
        'http://localhost:8000/cash';

    getCurrent() {

        return this.http
            .get<CashSessionResponse>(
                `${this.apiUrl}/current`
            )
            .pipe(
                map(
                    response =>
                        CashMapper.toSession(
                            response
                        )
                )
            );

    }

    getAll() {

        return this.http
            .get<CashSessionResponse[]>(
                this.apiUrl
            )
            .pipe(
                map(
                    responses =>
                        responses.map(
                            response =>
                                CashMapper.toSession(
                                    response
                                )
                        )
                )
            );

    }

    getById(sessionId: number): Observable<CashSession> {
        return this.http
            .get<CashSessionResponse>(
                `${this.apiUrl}/${sessionId}`
            )
            .pipe(
                map(response => CashMapper.toSession(response))
            );
    }

    getMovements(
        sessionId: number
    ) {

        return this.http
            .get<
                CashMovementResponse[]
            >(
                `${this.apiUrl}/${sessionId}/movements`
            )
            .pipe(
                map(
                    responses =>
                        responses.map(
                            response =>
                                CashMapper.toMovement(
                                    response
                                )
                        )
                )
            );

    }

    withdraw(
        amount: number,
        method: string
    ) {

        return this.http.post(
            `${this.apiUrl}/withdraw`,
            {
                amount,
                method
            }
        );

    }

    open(
        openingBalance: number
    ) {

        return this.http
            .post<CashSessionResponse>(
                `${this.apiUrl}?opening_balance=${openingBalance}`,
                {}
            )
            .pipe(
                map(
                    response =>
                        CashMapper.toSession(
                            response
                        )
                )
            );

    }

    close(
        sessionId: number,
        closingBalance: number
    ) {

        return this.http
            .post<CashSessionResponse>(
                `${this.apiUrl}/${sessionId}/close?closing_balance=${closingBalance}`,
                {}
            )
            .pipe(
                map(
                    response =>
                        CashMapper.toSession(
                            response
                        )
                )
            );

    }

}