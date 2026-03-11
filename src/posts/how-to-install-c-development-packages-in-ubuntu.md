---
title: "How to install C development packages in Ubuntu?"
slug: "how-to-install-c-development-packages-in-ubuntu"
date: "2023-12-15T02:05:08.771Z"
updated: "2023-12-28T15:55:18.656Z"
brief: "Following these instructions will update, upgrade, and install the required C development tools on a system utilizing the APT package manager, which is typically available in Debian-based distributions like Ubuntu:

Update Package Lists:
 sudo apt up..."
readTime: 2
tags:
  - "apt"
  - "Ubuntu"
  - "gcc compiler"
tagSlugs:
  - "apt"
  - "ubuntu"
  - "gcc-compiler"
seoTitle: "How to install C development packages in Ubuntu?"
seoDescription: "Following these instructions will update, upgrade, and install the required C development tools on a system utilizing the APT package manager, which is typically available in Debian-based distributions like Ubuntu:

Update Package Lists:
 sudo apt up..."
originalUrl: "https://blog.jyotiprakash.org/how-to-install-c-development-packages-in-ubuntu"
---

Following these instructions will update, upgrade, and install the required C development tools on a system utilizing the APT package manager, which is typically available in Debian-based distributions like Ubuntu:

1. **Update Package Lists**:
    
    ```sh
    sudo apt update
    ```
    
    This command fetches the list of available updates for all your repositories and "updates" them to get information on the newest versions of packages and their dependencies.
    
2. **Upgrade Installed Packages**:
    
    ```sh
    sudo apt upgrade
    ```
    
    After updating the package lists, this command will upgrade all your installed packages to the latest versions.
    
3. **Install build-essential Package**:
    
    ```sh
    sudo apt install build-essential
    ```
    
    The `build-essential` package includes the GCC compiler, make utility, and other necessary utilities for compiling C programs on a Linux system.
    
4. **Install module-assistant**:
    
    ```sh
    sudo apt install module-assistant
    ```
    
    The `module-assistant` utility is used for handling kernel modules in Debian-based systems. It's not strictly necessary for basic C development, but it can be useful if you plan to work with kernel modules.
    
5. **Install Additional Tools** (if needed): Sometimes, you might need additional libraries or tools depending on what you are developing. For example, if you need to work with Git version control, you can install Git with:
    
    ```sh
    sudo apt install git
    ```
    
6. **Install Debugging Tools**: If you need debugging tools like `gdb`, you can install them with:
    
    ```sh
    sudo apt install gdb
    ```
    
7. **Install Libraries**: If you need specific libraries for your development, you can install them using `apt`. For example, to install the standard C library development files, you can use:
    
    ```sh
    sudo apt install libc6-dev
    ```
    
8. **Clean Up**: After installing packages, it's a good practice to remove unnecessary packages and clean up the local repository of retrieved package files:
    
    ```sh
    sudo apt autoremove
    sudo apt autoclean
    ```