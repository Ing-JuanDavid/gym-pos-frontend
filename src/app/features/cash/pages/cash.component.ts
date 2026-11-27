import {
    Component,
    OnInit,
    computed,
    inject,
    signal
} from '@angular/core';

import {
    CurrencyPipe,
    DatePipe
} from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
    CashService
} from '../services/cash.service';

import { CashSession } from '../models/cash.model';

import { CashMovement } from '../models/cash.model';

@Component({
    selector: 'app-cash',
    standalone: true,
    imports: [
        FormsModule,
        CurrencyPipe,
        DatePipe
    ],
    templateUrl: './cash.component.html'
})
export class CashComponent
    implements OnInit {

    private readonly cashService =
        inject(CashService);

    currentSession =
        signal<CashSession | null>(
            null
        );

    movements =
        signal<CashMovement[]>([]);

    history =
        signal<CashSession[]>([]);

    loading =
        signal(true);

    withdrawModalOpen =
        signal(false);

    withdrawAmount = 0;

    withdrawMethod = 'EFECTIVO';

    openingBalance = 0;

    closingBalance = 0;

    ngOnInit(): void {

        this.loadCurrentSession();

        this.loadHistory();

    }

    loadCurrentSession(): void {

        this.cashService
            .getCurrent()
            .subscribe({

                next: session => {

                    this.currentSession.set(
                        session
                    );

                    this.loadMovements(
                        session.sessionId
                    );

                },

                error: () => {

                    this.currentSession.set(
                        null
                    );

                }

            });

    }

    loadMovements(
        sessionId: number
    ): void {

        this.cashService
            .getMovements(
                sessionId
            )
            .subscribe({

                next: movements => {

                    this.movements.set(
                        movements
                    );

                }

            });

    }

    loadHistory(): void {

        this.cashService
            .getAll()
            .subscribe({

                next: sessions => {

                    this.history.set(
                        sessions
                    );

                    this.loading.set(
                        false
                    );

                }

            });

    }

    openCash(): void {

        this.cashService
            .open(
                this.openingBalance
            )
            .subscribe({

                next: () => {

                    this.loadCurrentSession();

                    this.loadHistory();

                }

            });

    }

    closeCash(): void {

        const session =
            this.currentSession();

        if (!session) {
            return;
        }

        this.cashService
            .close(
                session.sessionId,
                this.closingBalance
            )
            .subscribe({

                next: () => {

                    this.currentSession.set(
                        null
                    );

                    this.loadHistory();

                }

            });

    }

    totalEntries = computed(() =>
        this.movements()
            .filter(
                movement =>
                    movement.movementType ===
                    'ENTRADA'
            )
            .reduce(
                (acc, movement) =>
                    acc + movement.amount,
                0
            )
    );

    totalExits = computed(() =>
        this.movements()
            .filter(
                movement =>
                    movement.movementType ===
                    'SALIDA'
            )
            .reduce(
                (acc, movement) =>
                    acc + movement.amount,
                0
            )
    );

    systemBalance = computed(() => {

        const session =
            this.currentSession();

        if (!session) {
            return 0;
        }

        return (
            session.openingBalance +
            this.totalEntries() -
            this.totalExits()
        );

    });


    openWithdrawModal(): void {

        this.withdrawModalOpen.set(
            true
        );

    }

    closeWithdrawModal(): void {

        this.withdrawModalOpen.set(
            false
        );

    }


    withdrawCash(): void {

        if (
            this.withdrawAmount <= 0
        ) {

            alert(
                'Ingrese un valor válido'
            );

            return;

        }

        this.cashService
            .withdraw(
                this.withdrawAmount,
                this.withdrawMethod
            )
            .subscribe({

                next: () => {

                    this.closeWithdrawModal();

                    const session =
                        this.currentSession();

                    if (
                        session
                    ) {

                        this.loadMovements(
                            session.sessionId
                        );

                    }

                },

                error: error => {

                    console.error(
                        error
                    );

                }

            });

    }


}