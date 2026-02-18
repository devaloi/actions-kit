package main

import "fmt"

// Reverse returns the input string reversed.
func Reverse(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}

// main demonstrates the Reverse function.
func main() {
	fmt.Println(Reverse("hello"))
}
