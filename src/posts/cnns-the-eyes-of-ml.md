---
title: "CNNs: The Eyes of ML"
slug: "cnns-the-eyes-of-ml"
date: "2025-01-30T08:59:56.424Z"
updated: "2025-02-04T07:17:16.440Z"
brief: "Before diving into Convolutional Neural Networks (CNNs), let's quickly recap what neural networks are. Neural networks are a class of machine learning models inspired by the human brain. They consist of layers of interconnected nodes (neurons) that p..."
readTime: 21
tags:
  - "CNN"
  - "neural networks"
  - "Machine Learning"
  - "pytorch"
  - "Python"
  - "convolutional networks"
  - "image classification"
tagSlugs:
  - "cnn"
  - "neural-networks"
  - "machine-learning"
  - "pytorch"
  - "python"
  - "convolutional-networks"
  - "image-classification"
seoTitle: "CNNs: The Eyes of ML"
seoDescription: "Before diving into Convolutional Neural Networks (CNNs), let's quickly recap what neural networks are. Neural networks are a class of machine learning models inspired by the human brain. They consist of layers of interconnected nodes (neurons) that p..."
originalUrl: "https://blog.jyotiprakash.org/cnns-the-eyes-of-ml"
---

Before diving into Convolutional Neural Networks (CNNs), let's quickly recap what neural networks are. Neural networks are a class of machine learning models inspired by the human brain. They consist of layers of interconnected nodes (neurons) that process input data, learn patterns, and make predictions. A typical neural network has an input layer, one or more hidden layers, and an output layer. Each neuron applies a weighted sum of its inputs followed by a non-linear activation function, such as ReLU or Sigmoid.

While traditional neural networks are powerful, they struggle with high-dimensional data like images. This is where CNNs shine. CNNs are specifically designed to process grid-like data, such as images, by leveraging spatial hierarchies and local patterns. They use convolutional layers to automatically and adaptively learn spatial features from input data, making them highly effective for tasks like image recognition, object detection, and more.

CNNs have revolutionized the field of computer vision and beyond. Here are some real-world applications:

* **Image Classification**: Identifying objects in images (e.g., classifying cats vs. dogs).
    
* **Object Detection**: Locating and classifying multiple objects within an image (e.g., self-driving cars detecting pedestrians and traffic signs).
    
* **Facial Recognition**: Identifying or verifying individuals based on facial features.
    
* **Medical Imaging**: Analyzing medical scans (e.g., detecting tumors in X-rays or MRIs).
    
* **Video Analysis**: Understanding and interpreting video content (e.g., action recognition in surveillance systems).
    

Images pose unique challenges for traditional neural networks:

1. **High Dimensionality**: A single image can have thousands or millions of pixels, each representing a feature. For example, a 256x256 RGB image has 196,608 input features. This makes fully connected networks computationally expensive and prone to overfitting.
    
2. **Spatial Hierarchies**: Important features in images (e.g., edges, textures, shapes) are often localized and hierarchical. Traditional neural networks struggle to capture these spatial relationships effectively.
    
3. **Translation Invariance**: Objects in images can appear in different locations, orientations, and scales. Traditional networks treat each pixel independently, making it hard to generalize across variations.
    

CNNs address these challenges by incorporating three key ideas:

1. **Local Receptive Fields**: Instead of connecting every neuron to every pixel, CNNs use small filters (kernels) that slide over the image to detect local patterns. This reduces the number of parameters and focuses on spatial hierarchies.
    
2. **Parameter Sharing**: The same filter is applied across the entire image, ensuring translation invariance and further reducing the number of parameters.
    
3. **Pooling**: Downsampling operations (e.g., max pooling) reduce the spatial dimensions of the feature maps, making the network more computationally efficient and robust to small translations.
    

## **Mathematical Background**

### **Neurons and Layers**

A neural network is composed of interconnected units called **neurons**, organized into **layers**:

* **Input Layer:** Receives raw data (e.g., pixel values of images).
    
* **Hidden Layers:** Perform intermediate computations and feature extraction.
    
* **Output Layer:** Produces the final prediction or classification.
    

Each neuron in a layer:

1. Takes inputs from the previous layer.
    
2. Computes a weighted sum of these inputs.
    
3. Adds a bias term.
    
4. Passes the result through an **activation function**.
    

Mathematically, if \\( x_1, x_2, \ldots, x_n \\) are the inputs to a neuron and \\( w_1, w_2, \ldots, w_n \\) are the corresponding weights, then:

$$z = \sum_{i=1}^{n} w_i \, x_i + b$$

The neuron’s output is:

$$a = \sigma(z)$$

where \\( \sigma(\cdot) \\) is an activation function.

### **Activation Functions**

Activation functions introduce non-linearity, enabling neural networks to learn complex functions. Common examples include:

* **Sigmoid -** \\(\sigma(x) = \frac{1}{1 + e^{-x}} \\)
    
* **Tanh -** \\(\tanh(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}}\\)
    
* **ReLU (Rectified Linear Unit) -** \\(\text{ReLU}(x) = \max(0, x)\\)
    

### **Differences Between Traditional Neural Networks and CNNs**

* **Local Connectivity:** CNNs connect each neuron only to a local region of the input, leveraging spatial locality in images.
    
* **Shared Weights:** A set of parameters (filters/kernels) is shared across different spatial locations, reducing the total number of learnable parameters.
    
* **Pooling Layers:** These layers help reduce the spatial dimensions of feature maps and introduce translational invariance.
    

## **Core Components of CNNs**

CNNs extend the traditional neural network architecture with specialized layers designed for image data.

### **Convolutional Layers**

#### **Convolution Operation**

The cornerstone of CNNs is the **convolution** operation, which applies a **filter** (or **kernel**) to the input. Consider a 2D input matrix \\( \mathbf{I} \\) (e.g., an image) and a 2D filter \\( \mathbf{K} \\) of size \\( k \times k \\) . The **2D convolution** is defined as:

$$(\mathbf{I} * \mathbf{K})(i, j) = \sum_{m} \sum_{n} \mathbf{I}(i + m, \; j + n)\,\mathbf{K}(m, \; n)$$

Here, \\( (i, j) \\) are the spatial coordinates in the output feature map, and the summation runs over the spatial dimensions of the filter \\( (m, n) \\) .

#### **Role of Filters/Kernels in Feature Extraction**

Each filter \\( \mathbf{K} \\) learns to detect specific features (e.g., edges, corners, textures). During backpropagation, the network adjusts the filter values to optimize feature extraction for a particular task (e.g., classification).

If the input has multiple channels (such as a 3-channel RGB image), each filter also spans all channels. The result is summed across channels to produce a single feature map:

$$(\mathbf{I} \mathbf{K}) = \sum_{c=1}^{C} \bigl(\mathbf{I}^{(c)} \mathbf{K}^{(c)}\bigr)$$

where \\( C \\) is the number of input channels.

### **Important Convolutional Hyperparameters**

In practice, when applying convolution in CNNs, you will frequently encounter the following hyperparameters:

1. **Kernel (Filter) Size \\( k \\)** :  
    Determines the height and width of the filter (e.g., \\( 3 \times 3 \\) , \\( 5 \times 5 \\) ).
    
2. **Stride \\( s \\)** :  
    The number of pixels (or units) by which the filter window moves across the input.
    
    * **Stride of 1**: The filter moves 1 pixel at a time.
        
    * **Stride of 2**: The filter jumps 2 pixels at a time, producing a smaller output feature map.
        
3. **Padding \\( p \\)** :  
    The amount of zero-padding added around the border of the input.
    
    * **Same Padding**: Pad such that the output size is the same as the input size (commonly used with stride = 1).
        
    * **Valid Padding**: No padding; the filter is only applied to “valid” positions where it fully fits inside the input.
        

#### **Computing the Output Dimensions**

When applying a 2D convolution with:

* Input dimension: \\( H_{\text{in}} \times W_{\text{in}} \\)
    
* Filter (kernel) size: \\( k \times k \\)
    
* Stride: \\( s \\)
    
* Padding: \\( p \\)
    

the output height \\( H_{\text{out}} \\) and width \\( W_{\text{out}} \\) are given by:

$$H_{\text{out}} = \frac{H_{\text{in}} - k + 2p}{s} + 1$$

$$W_{\text{out}} = \frac{W_{\text{in}} - k + 2p}{s} + 1$$

> **Example:**  
> If \\( H_{\text{in}} = 32 \\) , \\( W_{\text{in}} = 32 \\) , \\( k = 3 \\) , \\( s = 1 \\) , and \\( p = 1 \\) , then:
> 
> $$> H_{\text{out}} > = \frac{32 - 3 + 2 \times 1}{1} + 1 > = 32 >$$
> 
> $$> W_{\text{out}} > = \frac{32 - 3 + 2 \times 1}{1} + 1 > = 32 >$$
> 
> So, a \\( 3 \times 3 \\) filter with stride 1 and padding 1 preserves the spatial dimension at \\( 32 \times 32 \\) .

### **Activation Functions in CNNs**

After the convolution operation, the output is passed through a non-linear activation function such as **ReLU**, **Sigmoid**, or **Tanh**.

#### **Why ReLU is Predominantly Used**

* **Computational Efficiency:** \\( \max(0, x) \\) is simple and fast to compute.
    
* **Mitigates Vanishing Gradient Problem:** Allows gradients to flow for positive values.
    
* **Sparsity:** Outputs zero for negative values, leading to sparse feature maps and more efficient computation.
    

### **Pooling Layers**

Pooling layers downsample feature maps. By reducing spatial dimensions, they help:

* **Reduce Computation:** Fewer parameters to train in subsequent layers.
    
* **Introduce Translational Invariance:** Small shifts or distortions in input do not drastically change the pooled output.
    

#### **Common Pooling Operations**

* **Max Pooling -** \\(\text{MaxPool}(x) = \max(x_i) \quad \text{for } x_i \in \text{window} \\)
    
* **Average Pooling -** \\(\text{AvgPool}(x) = \frac{1}{n} \sum_{i=1}^{n} x_i \\)
    

#### **Pooling Example**

For a \\( 2 \times 2 \\) **max pooling** with stride 2, we take non-overlapping \\( 2 \times 2 \\) patches in the input and pick the maximum value within each patch. For instance:

$$\begin{bmatrix} 1 & 3 & 2 & 4 \\ 5 & 6 & 7 & 8 \\ 9 & 10 & 11 & 12 \\ 13 & 14 & 15 & 16 \\ \end{bmatrix} \;\rightarrow\; \begin{bmatrix} 6 & 8 \\ 14 & 16 \\ \end{bmatrix}$$

Here:

* First \\( 2 \times 2 \\) block: \\( \max(1,3,5,6) = 6 \\)
    
* Second \\( 2 \times 2 \\) block: \\( \max(2,4,7,8) = 8 \\)
    
* Third \\( 2 \times 2 \\) block: \\( \max(9,10,13,14) = 14 \\)
    
* Fourth \\( 2 \times 2 \\) block: \\( \max(11,12,15,16) = 16 \\)
    

### **Fully Connected Layers**

After multiple convolutional and pooling layers, CNNs often transition to **fully connected layers** (FC layers) to perform high-level reasoning or classification.

#### **Flattening**

Feature maps at the output of the last convolutional (or pooling) layer are **flattened** into a single vector. If the final feature maps have dimensions \\( D \times H \times W \\) , the flattened vector is of size \\( D \times H \times W \\) .

#### **Computation in a Fully Connected Layer**

A fully connected layer computes:

$$\mathbf{y} = \mathbf{W}\,\mathbf{x} + \mathbf{b}$$

where:

* \\( \mathbf{x} \\) is the flattened input feature vector.
    
* \\( \mathbf{W} \\) is a matrix of learnable weights.
    
* \\( \mathbf{b} \\) is the bias vector.
    

If \\( \mathbf{y} \\) corresponds to class scores, an activation function (such as **Softmax**) can be applied to obtain probabilities over the classes.

### **Dropout and Regularization**

#### **Preventing Overfitting in CNNs**

**Overfitting** occurs when a model learns spurious patterns specific to the training set, failing to generalize to new data. **Regularization** methods reduce overfitting by constraining the learning process.

#### **Dropout**

**Dropout** randomly sets a fraction of neurons to zero during training. This helps the network learn **redundant representations**, improving generalization.

* If the dropout rate is \\( p \\) , each neuron is kept with probability \\( 1 - p \\) .
    
* Mathematically, if \\( h \\) is a vector of activations, the dropout version of \\( h \\) is:
    

$$h_{\text{drop}} = h \cdot \text{Bernoulli}(1 - p)$$

* During inference, weights are scaled by \\( 1 - p \\) to account for the dropped connections during training.
    

#### **L2 Regularization**

Often referred to as **weight decay**, L2 regularization adds a penalty proportional to the square of the magnitude of weights:

$$\mathcal{L}{\text{total}} = \mathcal{L}{\text{original}} + \lambda \sum_{i} w_i^2$$

where \\( \lambda \\) is a regularization coefficient controlling the penalty term.

## **Understanding Inputs and Outputs in CNNs**

### **Data Flow Through a CNN**

1. **Input Layer**: Receives raw image data, typically in the form \\( (C, H, W) \\) where \\( C \\) \= number of channels, \\( H \\) \= height, \\( W \\) \= width.
    
2. **Convolutional Layers**: Apply filters to extract local features, producing feature maps of shape \\( (\text{number of filters}, H_{\text{out}}, W_{\text{out}}) \\) .
    
3. **Activation Functions**: Introduce non-linearity (often ReLU).
    
4. **Pooling Layers**: Downsample each feature map along spatial dimensions to reduce size and improve invariance.
    
5. **Fully Connected Layers**: Flatten the outputs of the last convolutional/pooling layer and process with linear layers to produce class scores (or other desired outputs).
    

### **Example Dimension Transformations**

Let’s consider a small example:

1. **Input Image**:  
    Shape: \\( 32 \times 32 \times 3 \\) (Height=32, Width=32, Channels=3)
    
2. **Convolutional Layer**:
    
    * **Filter Size**: \\( 3 \times 3 \\)
        
    * **Number of Filters**: 16
        
    * **Stride**: \\( 1 \\)
        
    * **Padding**: \\( 1 \\)
        
    * **Output Dimension**:
        
    
    $$H_{\text{out}} = \frac{32 - 3 + 2 \times 1}{1} + 1 = 32$$
    
    $$W_{\text{out}} = \frac{32 - 3 + 2 \times 1}{1} + 1 = 32$$
    
    So the output feature map shape is \\( 32 \times 32 \times 16 \\) .
    
3. **ReLU Activation**:
    
    * **Output**: \\( 32 \times 32 \times 16 \\) (same as input to ReLU)
        
4. **Max Pooling**:
    
    * **Pool Size**: \\( 2 \times 2 \\)
        
    * **Stride**: \\( 2 \\)
        
    * **Output Dimension**:
        
    
    $$H_{\text{out}} = \frac{32 - 2}{2} + 1 = 16$$
    
    $$W_{\text{out}} = \frac{32 - 2}{2} + 1 = 16$$
    
    Thus, output shape: \\( 16 \times 16 \times 16 \\) .
    
5. **Fully Connected Layer**:
    
    * **Input**: \\( 16 \times 16 \times 16 = 4096 \\)
        
    * **Output**: Number of classes (e.g., 10 for MNIST classification)
        

## **A Mini CNN Walkthrough**

Below is a mini “layer-by-layer” schematic for a simple CNN classification task on a \\( 32 \times 32 \times 3 \\) image:

1. **Input**: \\( (3,\, 32,\, 32) \\)
    
2. **Conv Layer** (16 filters, \\( 3 \times 3 \\) , stride=1, padding=1)  
    \\( \rightarrow \\) Output: \\( (16,\, 32,\, 32) \\)
    
3. **ReLU Activation**  
    \\( \rightarrow \\) Same: \\( (16,\, 32,\, 32) \\)
    
4. **Max Pooling** ( \\( 2 \times 2 \\) , stride=2)  
    \\( \rightarrow \\) Output: \\( (16,\, 16,\, 16) \\)
    
5. **Conv Layer** (32 filters, \\( 3 \times 3 \\) , stride=1, padding=1)  
    \\( \rightarrow \\) Output: \\( (32,\, 16,\, 16) \\)
    
6. **ReLU Activation**  
    \\( \rightarrow \\) Same: \\( (32,\, 16,\, 16) \\)
    
7. **Max Pooling** ( \\( 2 \times 2 \\) , stride=2)  
    \\( \rightarrow \\) Output: \\( (32,\, 8,\, 8) \\)
    
8. **Flatten**  
    \\( \rightarrow \\) Output: \\( (32 \times 8 \times 8) = 2048 \\)
    
9. **Fully Connected Layer** (e.g., 64 hidden units)  
    \\( \rightarrow \\) Output: \\( (64) \\)
    
10. **ReLU Activation**
    
11. **Fully Connected Layer** (output size = number of classes, say 10)  
    \\( \rightarrow \\) Output: \\( (10) \\)
    
12. **Softmax** (for classification)  
    \\( \rightarrow \\) Probability Distribution over 10 classes
    

**The Softmax function** is commonly used at the final layer of a classification network to convert raw output scores (often called logits) into probabilities for each class. It ensures that all output probabilities:

1. Are **non-negative** (no probability is less than zero).
    
2. **Sum up to 1** (valid probability distribution).
    

Mathematically, for a vector of logits \\( \mathbf{z} = (z_1, z_2, \ldots, z_K) \\) corresponding to \\( K \\) classes, the Softmax function produces a probability distribution \\( \mathbf{p} = (p_1, p_2, \ldots, p_K) \\) , where each component \\( p_k \\) is given by:

$$p_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}.$$

This is how it works in a **CNN classification** context:

1. **Network Outputs (Logits):** After the final fully connected (FC) layer, the network produces a set of \\( K \\) real numbers, one for each class. These are called **logits**.
    

**Apply Softmax:**  
We exponentiate each logit and divide by the sum of exponentials of all logits:

$$p_k = \frac{e^{z_k}}{\sum_{j=1}^K e^{z_j}}.$$

1. **Interpretation:**  
    Each \\( p_k \\) is the **predicted probability** of class \\( k \\) . Because the Softmax normalizes the outputs, the probabilities across all \\( K \\) classes sum to 1.
    
2. **Use for Prediction:**
    
    * **Argmax** of the probability vector \\( \mathbf{p} \\) picks the class with the highest probability.
        
    * **Loss Function** often used with Softmax is the **Cross-Entropy** loss, which measures the difference between the predicted probability distribution and the true distribution (the true label).
        

Adding the Softmax at the end of a CNN (or any classification network) transforms the network’s raw outputs into a clear probability distribution, making it straightforward to interpret and train via common loss functions.

## Practical Example with PyTorch and Jupyter Notebook (Using MNIST)

### Introduction to the Example

#### Overview of the Chosen Image Dataset: MNIST

The **MNIST** dataset contains:

* **Training Data:** 60,000 images
    
* **Test Data:** 10,000 images
    
* **Image Properties:** Grayscale images (1 channel), each 28×28 pixels in size
    
* **Classes:** 10 digit classes (0 through 9)
    

### Setting Up the Environment

Before diving into the code, ensure that you have PyTorch, torchvision, matplotlib, and any other required libraries installed. You can install these packages using pip:

```bash
pip install torch torchvision matplotlib
```

Launch Jupyter Notebook by running:

```bash
jupyter notebook
```

Then create a new Python notebook to begin your project.

**In this example, we will:**

* **Load and preprocess the MNIST dataset**
    
* **Implement two models:**
    
    * A **Plain Neural Network (Fully Connected Network):** This network flattens the image into a 784-dimensional vector and uses several dense layers.
        
    * A **Convolutional Neural Network (CNN):** This network retains the two-dimensional structure of the image by applying convolutional layers, followed by pooling and dense layers.
        
* **Train both models on MNIST** and compare their performance (accuracy) and efficiency (parameter count and training behavior).
    
* **Discuss why CNNs are more suitable for image data** than plain neural networks.
    

### Data Preparation

First, we load and preprocess MNIST. Both models will use the same data loaders.

```python
import torch
import torchvision
import torchvision.transforms as transforms

# Define transformations for MNIST.
# The MNIST dataset is normalized with mean=0.1307 and std=0.3081.
transform = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize((0.1307,), (0.3081,))
])

# Load the training dataset.
trainset = torchvision.datasets.MNIST(root='./data', train=True,
                                      download=True, transform=transform)
trainloader = torch.utils.data.DataLoader(trainset, batch_size=64,
                                          shuffle=True, num_workers=2)

# Load the test dataset.
testset = torchvision.datasets.MNIST(root='./data', train=False,
                                     download=True, transform=transform)
testloader = torch.utils.data.DataLoader(testset, batch_size=64,
                                         shuffle=False, num_workers=2)
```

### Model 1: Plain Neural Network (Fully Connected Network)

A plain neural network treats each pixel as an independent feature. For MNIST, each 28×28 image is flattened into a 784-element vector. This approach does not take advantage of the spatial relationships between pixels.

#### Defining the Plain Neural Network

```python
import torch.nn as nn
import torch.nn.functional as F

class PlainNN(nn.Module):
    def __init__(self):
        super(PlainNN, self).__init__()
        # Input size is 28*28 = 784
        self.fc1 = nn.Linear(28 * 28, 512)
        self.fc2 = nn.Linear(512, 256)
        self.fc3 = nn.Linear(256, 10)
        self.dropout = nn.Dropout(0.5)
    
    def forward(self, x):
        # Flatten the image: x shape = [batch_size, 1, 28, 28] -> [batch_size, 784]
        x = x.view(-1, 28 * 28)
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = F.relu(self.fc2(x))
        x = self.dropout(x)
        x = self.fc3(x)
        return x

# Instantiate the plain neural network.
plain_net = PlainNN()

# Print the number of parameters in PlainNN.
def count_parameters(model):
    return sum(p.numel() for p in model.parameters() if p.requires_grad)

print("Number of parameters in PlainNN:", count_parameters(plain_net))
```

*Explanation:*

* The network has three fully connected layers with dropout in between.
    
* The input is flattened, which loses the spatial structure.
    
* You can compare the parameter count later with that of the CNN.
    

### Model 2: Convolutional Neural Network (CNN)

CNNs use convolutional layers that preserve the spatial information by processing small patches of the image. This leads to far fewer parameters and typically better performance on images.

#### Defining the CNN

```python
class MNIST_CNN(nn.Module):
    def __init__(self):
        super(MNIST_CNN, self).__init__()
        # Convolutional layer 1: input channels=1, output channels=32, kernel size=3.
        self.conv1 = nn.Conv2d(1, 32, kernel_size=3, padding=1)
        # Convolutional layer 2: input channels=32, output channels=64, kernel size=3.
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        # Max pooling layer (2x2) will reduce spatial dimensions.
        self.pool = nn.MaxPool2d(2, 2)
        # After two poolings, the 28x28 image becomes 7x7.
        self.fc1 = nn.Linear(64 * 14 * 14, 128)
        self.fc2 = nn.Linear(128, 10)
        self.dropout = nn.Dropout(0.25)
    
    def forward(self, x):
        x = F.relu(self.conv1(x))
        x = F.relu(self.conv2(x))
        x = self.pool(x)  # Reduces spatial dimensions.
        x = x.view(-1, 64 * 14 * 14)  # Flatten the tensor.
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = self.fc2(x)
        return x

# Instantiate the CNN.
cnn_net = MNIST_CNN()

print("Number of parameters in CNN:", count_parameters(cnn_net))
```

*Explanation:*

* The CNN first applies two convolutional layers with ReLU activation.
    
* A pooling layer reduces the spatial dimensions, which decreases the number of parameters needed in the fully connected layer.
    
* The CNN retains the image's spatial structure, resulting in a model that is both more efficient and typically more accurate on image data.
    

### Training and Evaluation

Both models will be trained using the same training loop, loss function, and optimizer settings so that you can directly compare their performance.

#### Common Training Setup

```python
import torch.optim as optim

# Define the loss function.
criterion = nn.CrossEntropyLoss()

# Define optimizers for both models.
optimizer_plain = optim.Adam(plain_net.parameters(), lr=0.001)
optimizer_cnn = optim.Adam(cnn_net.parameters(), lr=0.001)

# Number of epochs for training.
num_epochs = 10
```

#### Training Function

Below is a training loop function that can be used to train any given model.

```python
def train_model(model, optimizer, trainloader, num_epochs):
    model.train()  # Set model to training mode.
    for epoch in range(num_epochs):
        running_loss = 0.0
        for i, data in enumerate(trainloader, 0):
            inputs, labels = data
            
            optimizer.zero_grad()
            outputs = model(inputs)
            loss = criterion(outputs, labels)
            loss.backward()
            optimizer.step()
            
            running_loss += loss.item()
            if i % 100 == 99:  # Print every 100 mini-batches.
                print(f'Epoch [{epoch + 1}/{num_epochs}], Batch [{i + 1}], Loss: {running_loss / 100:.4f}')
                running_loss = 0.0
    print('Finished Training')
```

#### Training the Plain Neural Network

```python
print("Training Plain Neural Network:")
train_model(plain_net, optimizer_plain, trainloader, num_epochs)
```

#### Training the CNN

```python
print("\nTraining CNN:")
train_model(cnn_net, optimizer_cnn, trainloader, num_epochs)
```

### Evaluating the Models

We evaluate both models on the test set to compare accuracy.

#### Evaluation Function

```python
def evaluate_model(model, testloader):
    model.eval()  # Set model to evaluation mode.
    correct = 0
    total = 0
    with torch.no_grad():
        for data in testloader:
            images, labels = data
            outputs = model(images)
            _, predicted = torch.max(outputs, 1)
            total += labels.size(0)
            correct += (predicted == labels).sum().item()
    accuracy = 100 * correct / total
    return accuracy

accuracy_plain = evaluate_model(plain_net, testloader)
accuracy_cnn = evaluate_model(cnn_net, testloader)

print(f'Accuracy of Plain Neural Network: {accuracy_plain:.2f}%')
print(f'Accuracy of CNN: {accuracy_cnn:.2f}%')
```

*Expected Outcome:*

* The **Plain Neural Network** may achieve a moderate accuracy, but it is generally less efficient because it flattens the image (losing spatial information) and tends to have a higher parameter count.
    
* The **CNN** usually achieves higher accuracy on image tasks like MNIST while using fewer parameters in the fully connected layers. The convolutional layers can learn spatial features such as edges and textures, making the network more robust.
    

### Analysis and Comparison

1. **Parameter Count:**
    
    * The CNN model typically has fewer parameters in the fully connected part because the pooling layers reduce the spatial dimensions.
        
    * When you print out the parameter counts (using the provided function), you should see that the CNN has a more efficient parameter usage.
        
2. **Accuracy:**
    
    * CNNs are designed to exploit the two-dimensional structure of image data, so they usually achieve better classification accuracy on image datasets.
        
    * In our example, the CNN is expected to outperform the plain neural network on MNIST.
        
3. **Efficiency:**
    
    * By using local connectivity (convolutional layers) and weight sharing, CNNs reduce redundancy and focus on learning features that are spatially invariant.
        
    * The plain network does not have these advantages and may require more data or deeper architectures to reach similar performance, often at the cost of more computation.
        

### **Troubleshooting and Common Issues**

Below are common issues you might encounter, along with suggestions and code snippets to help resolve them.

1. **Overfitting**
    
    * **Symptom**: Training accuracy is high, validation accuracy is significantly lower.
        
    * **Solutions**:
        
        * Increase **dropout** rate:
            
            ```python
            self.dropout = nn.Dropout(0.7)  # Increase from 0.5 to 0.7
            ```
            
        * **Increase Data Augmentation**: Try more aggressive transformations (random rotation, color jitter, etc.).
            
        * **Early Stopping**: Stop training when validation loss stops improving.
            
2. **Underfitting**
    
    * **Symptom**: Both training and validation accuracies are low.
        
    * **Solutions**:
        
        * **Increase Model Capacity**: Add more layers/filters.
            
        * **Train Longer**: Increase `num_epochs`.
            
        * **Reduce Regularization**: Lower dropout rate or remove weight decay in the optimizer.
            
3. **Vanishing/Exploding Gradients**
    
    * **Symptom**: Loss does not decrease or suddenly becomes `NaN`.
        
    * **Solutions**:
        
        * Use **ReLU** or other non-saturating activations.
            
        * **Gradient Clipping**:
            
            ```python
            nn.utils.clip_grad_norm_(net.parameters(), max_norm=1.0)
            ```
            
        * Reduce the network depth or adjust learning rate.
            
4. **Incorrect Data Shapes or Transform Issues**
    
    * **Symptom**: Runtime errors about dimension mismatches.
        
    * **Solution**:
        
        * Print the shape of your data and verify:
            
            ```python
            print(inputs.shape)
            ```
            
        * Ensure your transforms and network definitions match the input size.
            
5. **Learning Rate Too High/Low**
    
    * **Symptom**:
        
        * **Too High**: Training loss oscillates or diverges.
            
        * **Too Low**: Training is very slow or stuck.
            
    * **Solution**: Adjust `lr` in the optimizer, or use a **learning rate scheduler**.
        
6. **Class Imbalance**
    
    * **Symptom**: Certain classes consistently misclassified.
        
    * **Solution**:
        
        * Oversample minority classes or undersample majority classes.
            
        * Use class-weighted losses:
            
            ```python
            # For severely imbalanced data:
            weights = torch.tensor([weight_for_class_0, ..., weight_for_class_9]).to(device)
            criterion = nn.CrossEntropyLoss(weight=weights)
            ```
            
7. **Memory Issues / Hardware Constraints**
    
    * **Symptom**: CUDA out of memory error, or very slow training.
        
    * **Solution**:
        
        * Reduce `batch_size`.
            
        * Use a smaller model or fewer workers (`num_workers=0`).
            
        * Try **mixed precision** training (`torch.cuda.amp`).
            

## **Conclusion**

Understanding CNNs is crucial for anyone venturing into the fields of artificial intelligence and machine learning, especially those focusing on tasks involving image and video data. CNNs have revolutionized how machines perceive and interpret visual information, enabling advancements in areas like autonomous driving, facial recognition, and medical diagnostics. Mastery of CNNs not only equips you with the skills to build powerful models but also lays the groundwork for exploring more complex neural network architectures and applications.

### **Next Steps for Readers**

Now that you have a solid foundation in neural networks and CNNs, it's time to broaden your horizons and explore other fascinating areas within deep learning. Here are some recommended next steps:

#### **Recurrent Neural Networks (RNNs) and Long Short-Term Memory (LSTM) Networks**

* **Recurrent Neural Networks (RNNs):** Designed to handle sequential data, RNNs are ideal for tasks where context and order matter, such as language modeling, speech recognition, and time-series forecasting. Unlike CNNs, which excel at spatial feature extraction, RNNs are adept at capturing temporal dependencies.
    
* **Long Short-Term Memory (LSTM) Networks:** A special kind of RNN, LSTMs address the vanishing gradient problem inherent in standard RNNs, allowing them to learn long-term dependencies. They are widely used in applications like machine translation, sentiment analysis, and video captioning.
    

#### **Transformers and Large Language Models (LLMs)**

* **Transformers:** Introduced in the paper "Attention is All You Need," Transformers have revolutionized natural language processing (NLP) by enabling models to handle long-range dependencies more effectively than RNNs. They rely on self-attention mechanisms to weigh the importance of different input parts, making them highly scalable and efficient.
    
* **Large Language Models (LLMs):** Building on the Transformer architecture, LLMs like GPT (Generative Pre-trained Transformer) have demonstrated remarkable capabilities in generating human-like text, understanding context, and performing a wide range of language-related tasks. Exploring Transformers and LLMs will open doors to cutting-edge NLP applications and research.
    

#### **Advanced CNN Architectures and Techniques**

* **Transfer Learning:** Leveraging pre-trained models on large datasets can significantly reduce training time and improve performance, especially when working with limited data. Techniques like fine-tuning allow you to adapt these models to specific tasks.
    
* **CNN Variants:** Explore advanced architectures such as ResNet (Residual Networks), Inception Networks, and DenseNet. These models introduce innovations like residual connections and multi-scale feature extraction, enabling deeper and more efficient networks.
    
* **Hyperparameter Tuning:** Understanding how to optimize hyperparameters like learning rate, batch size, and network depth can lead to substantial improvements in model performance.
    

#### **Other Deep Learning Domains**

* **Generative Adversarial Networks (GANs):** Learn about GANs, which consist of generator and discriminator networks competing against each other to create realistic data samples. GANs are widely used in image generation, style transfer, and data augmentation.
    
* **Reinforcement Learning (RL):** Delve into RL, where agents learn to make decisions by interacting with an environment to maximize cumulative rewards. RL has applications in robotics, game playing, and autonomous systems.