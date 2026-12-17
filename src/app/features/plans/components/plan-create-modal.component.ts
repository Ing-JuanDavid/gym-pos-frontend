import {
  Component,
  EventEmitter,
  Output,
  Input,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-plan-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    @if (open) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      >
        <div
          class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
        >

          <!-- HEADER -->
          <div class="flex items-center justify-between border-b p-6">

            <h2 class="text-xl font-semibold">
              Crear plan
            </h2>

            <button
              type="button"
              (click)="onClose()"
              class="rounded-lg p-2 hover:bg-slate-100"
            >
              ✕
            </button>

          </div>

          <!-- FORMULARIO -->
          <form
            [formGroup]="form"
            (ngSubmit)="onSubmit()"
            novalidate
          >

            <div class="grid gap-4 p-6">

              <!-- NOMBRE -->
              <div>
                <label for="name" class="mb-1 block text-sm">
                  Nombre del plan *
                </label>

                <input
                  id="name"
                  type="text"
                  formControlName="name"
                  placeholder="Ej: Plan mensual"
                  maxlength="100"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('name')"
                  [attr.aria-invalid]="isInvalid('name')"
                />

                @if (isInvalid('name')) {
                  <p class="mt-1 text-xs text-red-600">

                    @if (form.controls.name.hasError('required')) {
                      El nombre del plan es obligatorio.
                    } @else if (form.controls.name.hasError('minlength')) {
                      El nombre debe tener al menos 2 caracteres.
                    } @else if (form.controls.name.hasError('maxlength')) {
                      El nombre no puede superar los 100 caracteres.
                    } @else if (form.controls.name.hasError('pattern')) {
                      El nombre no puede contener solo espacios.
                    }

                  </p>
                }
              </div>

              <!-- DESCRIPCIÓN -->
              <div>
                <label for="description" class="mb-1 block text-sm">
                  Descripción *
                </label>

                <textarea
                  id="description"
                  formControlName="description"
                  placeholder="Describe los beneficios del plan"
                  rows="3"
                  maxlength="500"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('description')"
                  [attr.aria-invalid]="isInvalid('description')"
                ></textarea>

                @if (isInvalid('description')) {
                  <p class="mt-1 text-xs text-red-600">

                    @if (form.controls.description.hasError('required')) {
                      La descripción es obligatoria.
                    } @else if (form.controls.description.hasError('minlength')) {
                      La descripción debe tener al menos 5 caracteres.
                    } @else if (form.controls.description.hasError('maxlength')) {
                      La descripción no puede superar los 500 caracteres.
                    } @else if (form.controls.description.hasError('pattern')) {
                      La descripción no puede contener solo espacios.
                    }

                  </p>
                }
              </div>

              <!-- DURACIÓN -->
              <div>
                <label for="duration" class="mb-1 block text-sm">
                  Duración en días *
                </label>

                <input
                  id="duration"
                  type="number"
                  formControlName="duration"
                  placeholder="Ej: 30"
                  min="1"
                  step="1"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('duration')"
                  [attr.aria-invalid]="isInvalid('duration')"
                />

                @if (isInvalid('duration')) {
                  <p class="mt-1 text-xs text-red-600">

                    @if (form.controls.duration.hasError('required')) {
                      La duración es obligatoria.
                    } @else if (form.controls.duration.hasError('min')) {
                      La duración debe ser mayor que cero.
                    } @else if (form.controls.duration.hasError('pattern')) {
                      La duración debe ser un número entero.
                    }

                  </p>
                }
              </div>

              <!-- PRECIO -->
              <div>
                <label for="amount" class="mb-1 block text-sm">
                  Precio *
                </label>

                <input
                  id="amount"
                  type="number"
                  formControlName="amount"
                  placeholder="Ej: 80000"
                  min="0.01"
                  step="0.01"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('amount')"
                  [attr.aria-invalid]="isInvalid('amount')"
                />

                @if (isInvalid('amount')) {
                  <p class="mt-1 text-xs text-red-600">

                    @if (form.controls.amount.hasError('required')) {
                      El precio es obligatorio.
                    } @else if (form.controls.amount.hasError('min')) {
                      El precio debe ser mayor que cero.
                    } @else if (form.controls.amount.hasError('pattern')) {
                      El precio debe ser válido y tener máximo 2 decimales.
                    }

                  </p>
                }
              </div>

            </div>

            <!-- FOOTER -->
            <div class="flex justify-end gap-3 border-t p-6">

              <button
                type="button"
                (click)="onClose()"
                class="rounded-lg border px-4 py-2"
              >
                Cancelar
              </button>

              <button
                type="submit"
                class="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
              >
                Crear plan
              </button>

            </div>

          </form>

        </div>
      </div>
    }
  `
})
export class PlanCreateModalComponent {

  private readonly fb = inject(FormBuilder);

  @Input()
  open = false;

  @Output()
  close = new EventEmitter<void>();

  @Output()
  save = new EventEmitter<any>();

  // FORMULARIO
  form = this.fb.nonNullable.group({

    name: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100),
        Validators.pattern(/.*\S.*/)
      ]
    ],

    description: [
      '',
      [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(500),
        Validators.pattern(/[\s\S]*\S[\s\S]*/)
      ]
    ],

    duration: [
      30,
      [
        Validators.required,
        Validators.min(1),
        Validators.pattern(/^\d+$/)
      ]
    ],

    amount: [
      0,
      [
        Validators.required,
        Validators.min(0.01),
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]
    ]

  });

  // VERIFICAR VALIDACIÓN
  isInvalid(
    field: keyof typeof this.form.controls
  ): boolean {

    const control = this.form.controls[field];

    return control.invalid && (
      control.touched || control.dirty
    );
  }

  // CERRAR FORMULARIO
  onClose(): void {

    this.form.reset({
      name: '',
      description: '',
      duration: 30,
      amount: 0
    });

    this.close.emit();
  }

  // GUARDAR PLAN
  onSubmit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    this.save.emit({
      name: value.name.trim(),
      description: value.description.trim(),
      duration: value.duration,
      amount: value.amount
    });
  }
}