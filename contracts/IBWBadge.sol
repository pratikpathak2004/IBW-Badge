// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract IBWBadge is ERC721 {
    uint256 public tokenIdCounter;

    constructor() ERC721("IBW Soulbound Badge", "IBW") {}

    function mintBadge(address recipient) public {
        tokenIdCounter++;
        _safeMint(recipient, tokenIdCounter);
    }
}
