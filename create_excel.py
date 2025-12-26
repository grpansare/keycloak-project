import pandas as pd

# Define the data
data = {
    'Username': ['jdoe', 'asmith', 'bwayne'],
    'Email': ['jdoe@example.com', 'asmith@example.com', 'bwayne@example.com'],
    'First Name': ['John', 'Alice', 'Bruce'],
    'Last Name': ['Doe', 'Smith', 'Wayne'],
    'Department': ['IT', 'HR', 'Finance']
}

# Create a DataFrame
df = pd.DataFrame(data)

# Save to Excel
df.to_excel('sample_users.xlsx', index=False)
print("sample_users.xlsx has been created successfully.")
