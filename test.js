
import { expect } from "chai";

import { add,mul } from "./math.js";

describe("Math functions",()=>{

    it("should add two numbers correctly",()=>{
        expect(add(2,3)).to.equal(5)
    })

    it("should multiply two number correctly",()=>{
        expect(mul(2,3)).to.equal(6np)
    })
})