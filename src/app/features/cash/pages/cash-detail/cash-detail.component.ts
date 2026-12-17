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

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import {
  forkJoin
} from 'rxjs';

import {
  CashService
} from '../../services/cash.service';

import {
  CashSession,
  CashMovement
} from '../../models/cash.model';

@Component({
  selector: 'app-cash-detail',
  standalone: true,
  imports: [
    CurrencyPipe,
    DatePipe,
    RouterLink
  ],
  templateUrl: './cash-detail.component.html'
})
export class CashDetailComponent implements OnInit {

  private readonly cashService =
    inject(CashService);

  private readonly route =
    inject(ActivatedRoute);

  readonly session =
    signal<CashSession | null>(null);

  readonly movements =
    signal<CashMovement[]>([]);

  readonly loading =
    signal(true);

  readonly errorMessage =
    signal('');

  ngOnInit(): void {

    const sessionId = Number(
      this.route.snapshot.paramMap.get('sessionId')
    );

    if (
      !Number.isInteger(sessionId) ||
      sessionId <= 0
    ) {
      this.errorMessage.set(
        'Identificador de caja inválido.'
      );

      this.loading.set(false);

      return;
    }

    this.loadSession(sessionId);

  }

  loadSession(sessionId: number): void {

    this.loading.set(true);

    this.errorMessage.set('');

    forkJoin({
      session: this.cashService.getById(sessionId),
      movements: this.cashService.getMovements(sessionId)
    })
      .subscribe({

        next: result => {

          this.session.set(result.session);

          this.movements.set(
            [...result.movements].sort(
              (a, b) =>
                b.createAt.localeCompare(a.createAt)
            )
          );

          this.loading.set(false);

        },

        error: error => {

          console.error(error);

          this.errorMessage.set(
            'No fue posible cargar el detalle de caja.'
          );

          this.loading.set(false);

        }

      });

  }

  // Entradas totales
  readonly totalEntries = computed(() =>

    this.movements()
      .filter(
        movement =>
          movement.movementType === 'ENTRADA'
      )
      .reduce(
        (total, movement) =>
          total + movement.amount,
        0
      )

  );

  // Salidas totales
  readonly totalExits = computed(() =>

    this.movements()
      .filter(
        movement =>
          movement.movementType === 'SALIDA'
      )
      .reduce(
        (total, movement) =>
          total + movement.amount,
        0
      )

  );

  // Balance calculado
  readonly systemBalance = computed(() => {

    const session = this.session();

    if (!session) {
      return 0;
    }

    return (
      session.openingBalance +
      this.totalEntries() -
      this.totalExits()
    );

  });

  // Diferencia de cierre
  readonly balanceDifference = computed(() => {

    const session = this.session();

    if (
      !session ||
      session.closingBalance === null
    ) {
      return null;
    }

    return (
      this.systemBalance() -
      session.closingBalance
    );

  });

  // Movimientos de efectivo
  readonly cashMovements = computed(() =>

    this.movements()
      .filter(
        movement =>
          movement.paymentType === 'EFECTIVO'
      )

  );

  // Balance neto de movimientos en efectivo
  readonly cashBalance = computed(() =>

    this.cashMovements()
      .reduce(
        (total, movement) =>

          total +
          (
            movement.movementType === 'ENTRADA'
              ? movement.amount
              : -movement.amount
          ),

        0
      )

  );

  // Movimientos de transferencia
  readonly transferMovements = computed(() =>

    this.movements()
      .filter(
        movement =>
          movement.paymentType === 'TRANSFERENCIA'
      )

  );

  // Balance neto de transferencias
  readonly transferBalance = computed(() =>

    this.transferMovements()
      .reduce(
        (total, movement) =>

          total +
          (
            movement.movementType === 'ENTRADA'
              ? movement.amount
              : -movement.amount
          ),

        0
      )

  );

  // Número de movimientos
  readonly totalMovements = computed(() =>
    this.movements().length
  );

}