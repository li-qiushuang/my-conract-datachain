import { ethers } from "hardhat";
import { writeFileSync, mkdirSync, existsSync } from "fs";
import { artifacts } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.getBalance()).toString());

  const DataStorage = await ethers.getContractFactory("DataStorage");
  const dataStorage = await DataStorage.deploy();
  await dataStorage.deployed();

  console.log("DataStorage address:", dataStorage.address);
  
  // 保存合约地址和ABI到文件，便于后续使用
  const contractsDir = "./frontend/src/contracts";

  if (!existsSync(contractsDir)) {
    mkdirSync(contractsDir, { recursive: true });
  }

  writeFileSync(
    contractsDir + "/dataStorage-address.json",
    JSON.stringify({ DataStorage: dataStorage.address }, undefined, 2)
  );

  const DataStorageArtifact = artifacts.readArtifactSync("DataStorage");

  writeFileSync(
    contractsDir + "/DataStorage.json",
    JSON.stringify(DataStorageArtifact, null, 2)
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });