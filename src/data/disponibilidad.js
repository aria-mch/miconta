
/*
 * DISPONIBILIDAD DE AGENDA
 * Mi Conta Brenda
 *
 * Estados:
 * - mesesSaturados: meses completos sin disponibilidad.
 * - fechasSaturadas: días específicos sin disponibilidad.
 *
 * Los meses se indican con números:
 * Enero = 1, febrero = 2, ..., diciembre = 12.
 */

export const disponibilidad = {
  2026: {
    mesesSaturados: [],
    fechasSaturadas: [
      '2026-12-28'
    ],
    fechasDescanso: [
      '2026-12-31'
    ]
  },

  2027: {
    mesesSaturados: [4, 12],
    fechasSaturadas: [
      '2027-01-04',
      '2027-01-08'
    ],
    fechasDescanso: [
      '2027-01-01',
      '2027-01-05'
    ]
  }
}
