import result1Before from '../assets/results/result-1-before.jpg'
import result1After from '../assets/results/result-1-after.jpg'
import result2Before from '../assets/results/result-2-before.jpg'
import result2After from '../assets/results/result-2-after.jpg'
import result3Before from '../assets/results/result-3-before.jpg'
import result3After from '../assets/results/result-3-after.jpg'

export interface ResultPair {
  id: number
  beforeImage: string
  afterImage: string
}

export const RESULTS: ResultPair[] = [
  {
    id: 1,
    beforeImage: result1Before,
    afterImage: result1After,
  },
  {
    id: 2,
    beforeImage: result2Before,
    afterImage: result2After,
  },
  {
    id: 3,
    beforeImage: result3Before,
    afterImage: result3After,
  },
]
