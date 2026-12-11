import { parseFileIntoArrayOfLines } from '../../utils'
const dataFolder = '/mnt/c/Users/joshs/code/advent-of-code-2026-data/day1/data'

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let result: number = 0
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let itemsList = new Map()
    for (let i = 0; i < fileLines.length; i++) {   
        let itemId = parseInt(fileLines[i].toString())
        if (!itemsList.has(itemId)) {
            itemsList.set(itemId, 1)
        } else {
            let priorValue : number = itemsList.get(itemId)
            itemsList.set(itemId, priorValue + 1)
        }
    }
    
    // Find the 3 largest values in the Map
    // Sort the values from the Map after converting to an array
    let sortedArray = [...itemsList].sort((a, b) => b[1] - a[1])
    // For part 1, find the top 3 values.
    // For part 2, find the bottom 3 values.
    if (partNumber === 1) {
        result = sortedArray[0][0] * sortedArray[1][0] * sortedArray[2][0]
    } else {
        result = sortedArray[sortedArray.length-1][0] * sortedArray[sortedArray.length-2][0] * sortedArray[sortedArray.length-3][0]
    }
    return result
}

// async function findDistanceBetweenLists(firstList: Array<number>, secondList: Array<number>) {
//     let totalDistance: number = 0
//     for (let i = 0; i < firstList.length; i++) {
//         totalDistance += Math.abs(secondList[i] - firstList[i])
//     }
//     return totalDistance
// }

// solution(dataFolder + '/tests/input.txt', 1)
// solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
