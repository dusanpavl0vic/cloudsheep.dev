import type { CalculatorText } from '../../types'

export const differentialDriveText: CalculatorText = {
  en: {
    title: 'Differential drive calculator',
    short: 'Wheel speeds for a two-wheeled robot from the motion you want.',
    description:
      'Turn a linear and an angular velocity into the speed of the left and right wheel. This is the inverse kinematics every two-wheeled robot runs.',
    fields: {
      linear: 'Linear velocity',
      angular: 'Angular velocity',
      radius: 'Wheel radius',
      track: 'Distance between wheels',
    },
    results: {
      left: 'Left wheel',
      right: 'Right wheel',
      leftSpeed: 'Left wheel speed',
      rightSpeed: 'Right wheel speed',
      turn: 'Turning radius',
    },
    messages: { straight: 'Straight line' },
    notes: [
      'A positive angular velocity turns the robot left, as in ROS.',
      'Set the linear velocity to zero and the robot spins in place: the wheels turn at the same speed in opposite directions.',
      'Compare the result with the rated speed of your motor under load, not its no-load speed.',
    ],
  },
  sr: {
    title: 'Kalkulator diferencijalnog pogona',
    short: 'Brzine točkova robota sa dva pogonska točka, iz željenog kretanja.',
    description:
      'Pretvori linearnu i ugaonu brzinu u brzinu levog i desnog točka. To je inverzna kinematika koju izvršava svaki robot sa dva točka.',
    fields: {
      linear: 'Linearna brzina',
      angular: 'Ugaona brzina',
      radius: 'Poluprečnik točka',
      track: 'Razmak točkova',
    },
    results: {
      left: 'Levi točak',
      right: 'Desni točak',
      leftSpeed: 'Brzina levog točka',
      rightSpeed: 'Brzina desnog točka',
      turn: 'Poluprečnik skretanja',
    },
    messages: { straight: 'Prava linija' },
    notes: [
      'Pozitivna ugaona brzina okreće robota ulevo, kao u ROS-u.',
      'Ako je linearna brzina nula, robot se okreće u mestu: točkovi se vrte istom brzinom u suprotnim smerovima.',
      'Rezultat uporedi sa brzinom motora pod opterećenjem, a ne u praznom hodu.',
    ],
  },
}
