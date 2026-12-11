import { solution, solutionPartTwo } from '../src/index'

const dataFolder = '/mnt/c/Users/joshs/code/advent-of-code-2026-data/day2/data'

describe('test solution', () => {
    it('result should be 16 with sample data', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input.txt', 1)
        expect(partOneAnswer).toBe(16)
    })

     it('result should be 11 with sample data 2', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input2.txt', 1)
        expect(partOneAnswer).toBe(11)
    })

     it('result should be 30 with sample data 3', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input3.txt', 1)
        expect(partOneAnswer).toBe(30)
    })

     it('result should be 35 with sample data 4', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input4.txt', 1)
        expect(partOneAnswer).toBe(35)
    })
    
    test('result should be 3895 with my data', async () => {
        let partOneAnswer = await solution(dataFolder + '/input.txt', 1)
        expect(partOneAnswer).toBe(3895)
    })
    
    test('part 2 result should be 33 with sample data', async () => {
        let partTwoAnswer = await solutionPartTwo(dataFolder + '/tests/part2/input.txt', 2)
        expect(partTwoAnswer).toBe(33)
    })
    
    // test('part 2 result should be 136246968 with my data', async () => {
    //     let partTwoAnswer = await solution(dataFolder + '/input.txt', 2)
    //     expect(partTwoAnswer).toBe(136246968)
    // })
})