const console = require('node:console')
const fs = require('node:fs/promises')

async function readProgram() {
  const data = await fs.readFile('./INPUT.txt', { encoding: 'utf8' })
  return data.trim().split('')
}

// Puzzle 1 SOLUTION
// Time complexity Θ(n)
async function puzzle1() {
  try {
    console.time('timer1')
    const programArray = await readProgram()
  
    // Forcefully create a large enough waypoints map
    // Could be improved with pagintation
    const waypointPattern = 'roygbv'
    let waypoints = ''
    for (let i = 0; i < 1000; i++) {
      waypoints += waypointPattern
    }
    
    let distance = 0
    for (let i = 0; i < programArray.length; i++) {
      while (true) {
        distance++
        if (programArray[i] === waypoints[distance])
          break
      }
    }
    console.log(distance)
    console.timeEnd('timer1')
    return distance
  } catch (err) {
    console.error(err)
  }
}

// Puzzle 2 solution BRUTE FORCE
// Time complexity Θ(n²)
// Coule be optimized to O(n) by looping once and
// computing distances directly at each element.
async function puzzle2BruteForce() {
  try {
    console.time('timer2')
    const programArray = await readProgram()

    for (let i = 0; i < programArray.length - 1; i++) {
      const waypointsAvailable = new Map()
      for (let j = i; j < programArray.length; j++) {
        if (!waypointsAvailable.has(programArray[j])) {
          waypointsAvailable.set(programArray[j], j)
          // small optimization, by checking if all colors are present
          if (waypointsAvailable.has('r') &&
            waypointsAvailable.has('o') &&
            waypointsAvailable.has('y') &&
            waypointsAvailable.has('g') &&
            waypointsAvailable.has('b') &&
            waypointsAvailable.has('v')) {
            break
          }
        }
      }
      // Find the best instruction, by order of precedence
      let bestIndex
      if (waypointsAvailable.has('r'))
        bestIndex = waypointsAvailable.get('r')
      else if (waypointsAvailable.has('v'))
        bestIndex = waypointsAvailable.get('v')
      else if (waypointsAvailable.has('b'))
        bestIndex = waypointsAvailable.get('b')
      else if (waypointsAvailable.has('g'))
        bestIndex = waypointsAvailable.get('g')
      else if (waypointsAvailable.has('y'))
        bestIndex = waypointsAvailable.get('y')
      else if (waypointsAvailable.has('o'))
        bestIndex = waypointsAvailable.get('o')
      // Switch the current instruction to the best one
      const temp = programArray[i]
      programArray[i] = programArray[bestIndex]
      programArray[bestIndex] = temp
    }
  
    // Forcefully create a large enough waypoints map
    // Could be improved with pagintation
    const waypointPattern = 'roygbv'
    let waypoints = ''
    for (let i = 0; i < 1000; i++) {
      waypoints += waypointPattern
    }
    
    let distance = 0
    for (let i = 0; i < programArray.length; i++) {
      while (true) {
        distance++
        if (programArray[i] === waypoints[distance])
          break
      }
    }
    console.log(distance)
    console.timeEnd('timer2')
    return distance
  } catch (err) {
    console.error(err)
  }
}

puzzle1()
puzzle2BruteForce()