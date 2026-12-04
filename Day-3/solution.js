const console = require('node:console')
const fs = require('node:fs/promises')

async function readMap() {
    const data = await fs.readFile('./INPUT.txt', { encoding: 'utf-8' })
    return data.trim().split('\n').map((subarray) => subarray.split(''))
}

// Puzzle 1 SOLUTION
// Time complexity Θ(N³), where N is the side length of the square grid.
async function puzzle1() {
    try {
        console.time('timer1')
        const mapArray = await readMap()
        const WIDTH = mapArray[0].length
        const HEIGHT = mapArray.length
        let squares = 0
        for (let i = 0; i < HEIGHT - 1; i++) {
            for (let j = 0; j < WIDTH - 1; j++) {
                if (mapArray[i][j] === '.') continue
    
                let distanceTravelled = 0
                for (let k = j + 1; k < WIDTH; k++) {
                    distanceTravelled++
                    if (mapArray?.[i + distanceTravelled]?.[k] === undefined) break
                    if (mapArray[i + distanceTravelled][k] === '.') continue
                    
                    if (mapArray[i][k] === "#" && mapArray[i + distanceTravelled][j] === "#")
                        squares++
                }
            }
        }
        console.log(squares)
        console.timeEnd('timer1')
        return squares
    } catch (err) {
        console.error(err)
    }
}

// Puzzle 2 SOLUTION
// Time complexity O(H² * W²), where H is the number of rows and W is the number of columns.
async function puzzle2() {
    try {
        console.time('timer2')
        const mapArray = await readMap()
        const WIDTH = mapArray[0].length
        const HEIGHT = mapArray.length
        let squares = 0
        // Ugly seeing 4 nested for loops, but can't think
        // of another way, than checking for each possible corner ..
        for (let i = 0; i < HEIGHT - 1; i++) {
            for (let j = 0; j < WIDTH - 1; j++) {
                if (mapArray[i][j] === '.') continue
    
                let distanceTravelledX = 0
                let distanceTravelledY = 0
                for (let k = j + 1; k < WIDTH; k++) {
                    distanceTravelledX++
                    for (let m = i + 1; m < HEIGHT; m++) {
                        distanceTravelledY++
                        if (mapArray?.[m]?.[k] === undefined) break
                        if (mapArray?.[m]?.[k] === '.') continue
                        
                        // straight
                        if (
                            mapArray?.[m - distanceTravelledX]?.[k] === '#' &&
                            mapArray?.[m]?.[k - distanceTravelledY] === '#' &&
                            m - distanceTravelledX === i &&
                            k - distanceTravelledY === j
                        ) squares++
                        // rotated square
                        if (
                            mapArray?.[m + distanceTravelledX]?.[k - distanceTravelledY] === '#' &&
                            mapArray?.[i + distanceTravelledX]?.[j - distanceTravelledY] === '#'
                        ) squares++
                    }
                    distanceTravelledY = 0
                }
            }
        }
        console.log(squares)
        console.timeEnd('timer2')
        return squares
    } catch (err) {
        console.error(err)
    }
}

puzzle1()
puzzle2()
