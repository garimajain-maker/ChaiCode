const hre = require("hardhat");
 async function main() {
    //fetching bytecode  and abi
    const Chai = await hre.ethers.getContractFactory("chai");
// creating  an instance  of our smart contract
     const chai =await Chai.deploy();
     await chai.waitForDeployment();
     console.log("deployed contract address", `${chai.target}`)

 }
main().catch((error)=>{
    console.error(error)
    process.exitCode=1;
})
// 0xA99a0736E586d5278bAE804Caa79Bad76699c71A