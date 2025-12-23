import { Contract, ethers, formatUnits, parseEther } from "ethers";

const PARASWAP_ROUTER = '0xd9e1cE17f2641f24aE83637ab66a2cca9C378B9F';
const UNISWAP_ROUTER = '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D';



const amountIn = parseEther('1');

const WETH = '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2';
const DAI = '0x6B175474E89094C44Da98b954EedeAC495271d0F';

const provider = new ethers.JsonRpcProvider('https://ethereum-rpc.publicnode.com');
const ABI = [
    'function getAmountsOut(uint amountIn, address[] memory path) public view returns (uint[] memory amounts)'
]
const paraswapRouter = new Contract(
    PARASWAP_ROUTER,
    ABI,
    provider
)

const uniswapRouter = new Contract(
    UNISWAP_ROUTER,
    ABI,
    provider
)
const getPrice = async (router: Contract) => {
    const getAmountsOut = router.getFunction('getAmountsOut');
    const amounts = await getAmountsOut(amountIn, [WETH, DAI]);
    // console.log(amounts);
    // const price = formatUnits(amounts[1].toString(), 18);
    return amounts[1];
}



const TX_FEE = 0.003;

const main = async () => {
    const daiInUniswap = await getPrice(uniswapRouter);
    const daiInParaswap = await getPrice(paraswapRouter);
    console.log("DAI price in Uniswap:", formatUnits(daiInUniswap.toString(), 18));
    console.log("DAI price in Paraswap:", formatUnits(daiInParaswap.toString(), 18));
    const priceDifference = Math.abs(Number(daiInParaswap - daiInUniswap));
    const spread = priceDifference - Number(daiInUniswap) * TX_FEE - Number(daiInParaswap) * TX_FEE;
    if (spread < 0) console.log("Cannot arbitrage");
    else if (daiInUniswap < daiInParaswap) console.log("Buy on Uniswap, sell on Paraswap");
    else console.log("Buy on Paraswap, sell on Uniswap");

}
main();