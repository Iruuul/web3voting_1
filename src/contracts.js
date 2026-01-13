export const CONTRACT_ADDRESS = "0x8C1ee39b82da4912cc44D4921eb5F79b507a8FFE";
export const CONTRACT_ABI = [
    {
        "inputs": [{"internalType":"string[]","name":"candidateNames","type":"string[]"}],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [{"internalType":"uint256","name":"","type":"uint256"}],
        "name": "candidates",
        "outputs": [
            {"internalType": "string", "name": "name", "type": "string"},
            {"internalType": "uint256", "name": "voteCount", "type": "uint256"}
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{"internalType":"uint256","name":"index","type":"uint256"}],
        "name": "getCandidate",
        "outputs": [
            {"internalType": "string", "name":"","type":"string"},
            {"internalType": "uint256", 	"name":"","type":"uint256"}
        ],
        "stateMutability": 	"view",
       	"type":"function"
    },
    {
       	"inputs":[],
      	"name":"getCandidatesCount",
      	"outputs":[{"internalType":"uint256","name":"","type":"uint256"}],
      	"stateMutability":"view",
      	"type":"function"
    },
    {
      	"inputs":[{"internalType":"address","name":"","type":"address"}],
      	"name":"hasVoted",
      	"outputs":[{"internalType":"bool","name":"","type":"bool"}],
      	"stateMutability":"view",
      	"type":"function"
    },
    {
      	"inputs":[{"internalType":"uint256","name":"index","type":"uint256"}],
      	"name":"vote",
      	"outputs":[],
      	"stateMutability":"nonpayable",
      	"type":"function"
    }
];