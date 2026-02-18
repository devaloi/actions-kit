"""Tests for the greeting module."""

from app import greet


def test_greet_with_name():
    """Greet returns personalized message for valid name."""
    assert greet("Alice") == "Hello, Alice!"


def test_greet_with_empty_string():
    """Greet returns default message for empty string."""
    assert greet("") == "Hello, World!"


def test_greet_with_whitespace_only():
    """Greet returns default message for whitespace-only input."""
    assert greet("   ") == "Hello, World!"


def test_greet_strips_whitespace():
    """Greet strips leading and trailing whitespace from name."""
    assert greet("  Bob  ") == "Hello, Bob!"
