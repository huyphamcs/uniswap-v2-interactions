import { ethers, formatUnits } from "ethers";


// Declare router 02 deployed contract address
const ROUTER02_ADDRESS = '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D'

// Create a new provider on ethereum mainnnet
const provider = new ethers.JsonRpcProvider('https://ethereum-rpc.publicnode.com');

// Create the abi for the function that we wanna interact
const ABI = [
    'function getAmountsOut(uint amountIn, address[] memory path) public view returns (uint[] memory amounts)'
]

// Declare the amount in (the amount that we wanna swap)
const amountIn = ethers.parseEther('1');

// Declare a pair of WETH and USDC in the pool
const WETH_USDC_ADDRESS = ['0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48']

// Create a router to interact with uniswap core
const router = new ethers.Contract(
    ROUTER02_ADDRESS,
    ABI,
    provider,
);

const main = async () => {
    const getAmountsOut = router.getFunction('getAmountsOut');
    const amounts = await getAmountsOut(amountIn, WETH_USDC_ADDRESS);
    const price = formatUnits(amounts[1].toString(), 6);
    console.log(price);
}
main(); 
