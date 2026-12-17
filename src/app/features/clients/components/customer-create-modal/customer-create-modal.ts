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
  selector: 'app-client-create',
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

          <!-- Header -->
          <div class="flex items-center justify-between border-b p-6">
            <h2 class="text-xl font-semibold">
              Crear cliente
            </h2>

            <button
              type="button"
              (click)="onClose()"
              class="rounded-lg p-2 hover:bg-slate-100"
            >
              ✕
            </button>
          </div>

          <!-- Formulario -->
          <form
            [formGroup]="form"
            (ngSubmit)="onSubmit()"
            novalidate
          >

            <div class="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">

              <!-- DOCUMENTO -->
              <div>
                <label for="nuip" class="mb-1 block text-sm">
                  Documento *
                </label>

                <input
                  id="nuip"
                  type="text"
                  inputmode="numeric"
                  maxlength="20"
                  formControlName="nuip"
                  [attr.aria-invalid]="isInvalid('nuip')"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('nuip')"
                />

                @if (isInvalid('nuip')) {
                  <p class="mt-1 text-xs text-red-600">
                    @if (form.controls.nuip.hasError('required')) {
                      El documento es obligatorio.
                    } @else if (form.controls.nuip.hasError('pattern')) {
                      El documento debe contener únicamente números,
                      con un máximo de 20 dígitos.
                    } @else if (form.controls.nuip.hasError('maxlength')) {
                      El documento no puede superar los 20 dígitos.
                    }
                  </p>
                }
              </div>

              <!-- NOMBRE -->
              <div>
                <label for="first_name" class="mb-1 block text-sm">
                  Nombre *
                </label>

                <input
                  id="first_name"
                  type="text"
                  maxlength="100"
                  formControlName="first_name"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('first_name')"
                />

                @if (isInvalid('first_name')) {
                  <p class="mt-1 text-xs text-red-600">
                    @if (form.controls.first_name.hasError('required')) {
                      El nombre es obligatorio.
                    } @else if (form.controls.first_name.hasError('minlength')) {
                      El nombre debe tener al menos 2 caracteres.
                    } @else if (form.controls.first_name.hasError('maxlength')) {
                      El nombre no puede superar los 100 caracteres.
                    }
                  </p>
                }
              </div>

              <!-- APELLIDO -->
              <div>
                <label for="last_name" class="mb-1 block text-sm">
                  Apellido *
                </label>

                <input
                  id="last_name"
                  type="text"
                  maxlength="100"
                  formControlName="last_name"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('last_name')"
                />

                @if (isInvalid('last_name')) {
                  <p class="mt-1 text-xs text-red-600">
                    @if (form.controls.last_name.hasError('required')) {
                      El apellido es obligatorio.
                    } @else if (form.controls.last_name.hasError('minlength')) {
                      El apellido debe tener al menos 2 caracteres.
                    } @else if (form.controls.last_name.hasError('maxlength')) {
                      El apellido no puede superar los 100 caracteres.
                    }
                  </p>
                }
              </div>

              <!-- TELÉFONO -->
              <div>
                <label for="phone" class="mb-1 block text-sm">
                  Teléfono *
                </label>

                <input
                  id="phone"
                  type="tel"
                  inputmode="numeric"
                  maxlength="15"
                  formControlName="phone"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('phone')"
                />

                @if (isInvalid('phone')) {
                  <p class="mt-1 text-xs text-red-600">
                    @if (form.controls.phone.hasError('required')) {
                      El teléfono es obligatorio.
                    } @else if (form.controls.phone.hasError('pattern')) {
                      El teléfono debe contener entre 7 y 15 dígitos.
                    }
                  </p>
                }
              </div>

              <!-- CORREO -->
              <div>
                <label for="email" class="mb-1 block text-sm">
                  Correo electrónico
                </label>

                <input
                  id="email"
                  type="email"
                  maxlength="254"
                  formControlName="email"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('email')"
                />

                @if (isInvalid('email')) {
                  <p class="mt-1 text-xs text-red-600">
                    @if (form.controls.email.hasError('email')) {
                      Ingresa un correo electrónico válido.
                    } @else if (form.controls.email.hasError('maxlength')) {
                      El correo no puede superar los 254 caracteres.
                    }
                  </p>
                }
              </div>

              <!-- SEXO -->
              <div>
                <label for="sex" class="mb-1 block text-sm">
                  Sexo *
                </label>

                <select
                  id="sex"
                  formControlName="sex"
                  class="w-full rounded-lg border px-3 py-2"
                  [class.border-red-500]="isInvalid('sex')"
                >
                  <option value="">Seleccione</option>
                  <option value="M">Masculino</option>
                  <option value="F">Femenino</option>
                  <option value="N">No especifica</option>
                </select>

                @if (isInvalid('sex')) {
                  <p class="mt-1 text-xs text-red-600">
                    Debes seleccionar una opción.
                  </p>
                }
              </div>

              <!-- FECHA DE NACIMIENTO -->
              <div>
                <label for="birth" class="mb-1 block text-sm">
                  Fecha de nacimiento
                </label>

                <input
                  id="birth"
                  type="date"
                  formControlName="birth"
                  class="w-full rounded-lg border px-3 py-2"
                />
              </div>

            </div>

            <!-- Footer -->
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
                Crear cliente
              </button>

            </div>

          </form>
        </div>
      </div>
    }
  `
})
export class ClientCreateComponent {

  private readonly fb = inject(FormBuilder);

  @Input()
  open = false;

  @Output()
  close = new EventEmitter<void>();

  @Output()
  save = new EventEmitter<any>();

  // FORMULARIO
  form = this.fb.nonNullable.group({

    nuip: [
      '',
      [
        Validators.required,
        Validators.maxLength(20),
        Validators.pattern(/^\d{1,20}$/)
      ]
    ],

    first_name: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]
    ],

    last_name: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]
    ],

    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{7,15}$/)
      ]
    ],

    email: [
      '',
      [
        Validators.email,
        Validators.maxLength(254)
      ]
    ],

    sex: [
      '',
      Validators.required
    ],

    birth: ['']

  });

  // VERIFICAR SI UN CAMPO ES INVÁLIDO
  isInvalid(field: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[field];

    return control.invalid && (
      control.touched || control.dirty
    );
  }

  // CERRAR FORMULARIO
  onClose(): void {
    this.form.reset();
    this.close.emit();
  }

  // GUARDAR CLIENTE
  onSubmit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    this.save.emit({
      nuip: value.nuip,
      first_name: value.first_name.trim(),
      last_name: value.last_name.trim(),
      phone: value.phone,
      email: value.email.trim(),
      sex: value.sex,
      birth: value.birth || null
    });
  }
}