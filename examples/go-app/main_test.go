package main

import "testing"

func TestReverse_ReturnsReversedString(t *testing.T) {
	got := Reverse("hello")
	want := "olleh"
	if got != want {
		t.Errorf("Reverse(\"hello\") = %q, want %q", got, want)
	}
}

func TestReverse_EmptyStringReturnsEmpty(t *testing.T) {
	got := Reverse("")
	want := ""
	if got != want {
		t.Errorf("Reverse(\"\") = %q, want %q", got, want)
	}
}

func TestReverse_SingleCharacterReturnsSame(t *testing.T) {
	got := Reverse("a")
	want := "a"
	if got != want {
		t.Errorf("Reverse(\"a\") = %q, want %q", got, want)
	}
}

func TestReverse_HandlesUnicode(t *testing.T) {
	got := Reverse("日本語")
	want := "語本日"
	if got != want {
		t.Errorf("Reverse(\"日本語\") = %q, want %q", got, want)
	}
}
