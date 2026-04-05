// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Counter {
    uint256 private count;
    address public owner;

    event CountChanged(uint256 newCount, address changedBy);

    constructor() {
        count = 0;
        owner = msg.sender;
    }

    /// @notice Increments the counter by 1
    function increment() public {
        count += 1;
        emit CountChanged(count, msg.sender);
    }

    /// @notice Decrements the counter by 1. Reverts if count is already 0.
    function decrement() public {
        require(count > 0, "Counter: count cannot go below zero");
        count -= 1;
        emit CountChanged(count, msg.sender);
    }

    /// @notice Returns the current count. Free to call — no gas needed.
    function getCount() public view returns (uint256) {
        return count;
    }

    /// @notice Resets the counter to 0. Only the original deployer can call this.
    function reset() public {
        require(msg.sender == owner, "Counter: only owner can reset");
        count = 0;
        emit CountChanged(count, msg.sender);
    }
}
