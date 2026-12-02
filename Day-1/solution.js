const console = require('node:console')
const fs = require('node:fs/promises')

async function readIds() {
  const data = await fs.readFile('./INPUT.txt', { encoding: 'utf8' })
  return data.trim().split('\n').map((s) => Number(s))
}

// Puzzle 1 SOLUTION
// Time complexity Θ(n)
async function puzzle1() {
  try {
    console.time('timer1')
    const idArray = await readIds()

    const idFrequencies = new Map()
    const top3IDs = []
    const top3Frequencies = [1, 1, 1]

    for (let i = 0; i < idArray.length; i++) {
      const currentId = idArray[i]
      if (idFrequencies.has(currentId)) {
        idFrequencies.set(currentId, idFrequencies.get(currentId) + 1)
      } else {
        idFrequencies.set(currentId, 1)
      }

      const currentFrequency = idFrequencies.get(currentId)
      if (currentFrequency > top3Frequencies[0]) {
        if (top3Frequencies[0] > top3Frequencies[1]) {
          top3Frequencies[1] = top3Frequencies[0]
          top3IDs[1] = top3IDs[0]
        }
        top3Frequencies[0] = currentFrequency
        top3IDs[0] = currentId
      } else if (currentFrequency > top3Frequencies[1]) {
        if (top3Frequencies[1] > top3Frequencies[2]) {
          top3Frequencies[2] = top3Frequencies[1]
          top3IDs[2] = top3IDs[1]
        }
        top3Frequencies[1] = currentFrequency
        top3IDs[1] = currentId
      } else if (currentFrequency > top3Frequencies[2]) {
        top3Frequencies[2] = currentFrequency
        top3IDs[2] = currentId
      }
    }

    const answer = top3IDs[0] * top3IDs[1] * top3IDs[2]
    console.log(answer)
    console.timeEnd('timer1')
    return answer
  } catch (err) {
    console.error(err)
  }
}

// Puzzle one solution BRUTE FORCE
// Time complexity O(n²)
async function puzzle1BruteForce() {
  console.time('brute force')
  const idArray = await readIds()

  const top3Frequencies = [1, 1, 1]
  const top3IDs = []
  for (let i = 0; i < idArray.length; i++) {
    const currentId = idArray[i]
    if (top3IDs.includes(currentId)) continue

    let frequencies = 1
    for (let j = i + 1; j < idArray.length; j++) {
      if (idArray[j] === currentId) {
        frequencies++
      }
    }

    if (frequencies > top3Frequencies[0]) {
      if (top3Frequencies[0] > top3Frequencies[1]) {
        top3Frequencies[1] = top3Frequencies[0]
        top3IDs[1] = top3IDs[0]
      }
      top3Frequencies[0] = frequencies
      top3IDs[0] = currentId
    } else if (frequencies > top3Frequencies[1]) {
      if (top3Frequencies[1] > top3Frequencies[2]) {
        top3Frequencies[2] = top3Frequencies[1]
        top3IDs[2] = top3IDs[1]
      }
      top3Frequencies[1] = frequencies
      top3IDs[1] = currentId
    } else if (frequencies > top3Frequencies[2]) {
      top3Frequencies[2] = frequencies
      top3IDs[2] = currentId
    }
  }

  const answer = top3IDs[0] * top3IDs[1] * top3IDs[2]
  console.log(answer)
  console.timeEnd('brute force')
}

// Puzzle 2 SOLUTION
// Time complexity O(n)
async function puzzle2() {
  try {
    console.time('timer2')
    const idArray = await readIds()

    const idFrequencies = new Map()
    for (let i = 0; i < idArray.length; i++) {
      const currentId = idArray[i]
      if (idFrequencies.has(currentId)) {
        idFrequencies.set(currentId, idFrequencies.get(currentId) + 1)
      } else {
        idFrequencies.set(currentId, 1)
      }
    }

    const top3IDs = []
    const top3Frequencies = [Infinity, Infinity, Infinity]
    for (const [id, frequency] of idFrequencies) {
      if (frequency < top3Frequencies[0]) {
        if (top3Frequencies[0] < top3Frequencies[1]) {
          top3Frequencies[1] = top3Frequencies[0]
          top3IDs[1] = top3IDs[0]
        }
        top3Frequencies[0] = frequency
        top3IDs[0] = id
      } else if (frequency < top3Frequencies[1]) {
        if (top3Frequencies[1] < top3Frequencies[2]) {
          top3Frequencies[2] = top3Frequencies[1]
          top3IDs[2] = top3IDs[1]
        }
        top3Frequencies[1] = frequency
        top3IDs[1] = id
      } else if (frequency < top3Frequencies[2]) {
        top3Frequencies[2] = frequency
        top3IDs[2] = id
      }
    }

    const answer = top3IDs[0] * top3IDs[1] * top3IDs[2]
    console.log(answer)
    console.timeEnd('timer2')
    return answer
  } catch (err) {
    console.error(err)
  }
}

puzzle1()
puzzle2()
// puzzle1BruteForce()
