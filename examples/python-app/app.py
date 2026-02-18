"""Simple greeting module."""


def greet(name: str) -> str:
    """Return a greeting message for the given name."""
    if not name or not name.strip():
        return "Hello, World!"
    return f"Hello, {name.strip()}!"


if __name__ == "__main__":
    print(greet("Python"))
    print(greet(""))
    print(greet("  Alice  "))
