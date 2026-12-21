import { Wallet } from "lucide-react";
import { BudgetOverview } from "../DashboardSections";
import { defaultExpenses } from "./budgetData";
import usePersistentState from "../hooks/usePersistentState";
import PageHeading from "./PageHeading";
import PrimaryButton from "./PrimaryButton";
import { useAppUi } from "../ui/useAppUi";

export default function BudgetTracker() {
  const [expenseList, setExpenseList] = usePersistentState(
    "planora-expenses",
    defaultExpenses,
  );
  const { openDialog, notify } = useAppUi();
  const spent = expenseList.reduce((total, expense) => total + Number(expense.amount), 0);

  function editExpense(expense) {
    openDialog({
      title: expense ? "Edit expense" : "Add expense",
      fields: [
        { name: "name", label: "Expense", value: expense?.name },
        { name: "date", label: "Date", value: expense?.date },
        {
          name: "amount",
          label: "Amount (₹)",
          type: "number",
          min: "1",
          value: expense?.amount,
        },
      ],
      submitLabel: expense ? "Save expense" : "Add expense",
      onSubmit: (values) => {
        const updatedExpense = { ...values, amount: Number(values.amount) };
        setExpenseList((current) =>
          expense
            ? current.map((entry) =>
                entry.id === expense.id ? { ...updatedExpense, id: entry.id } : entry,
              )
            : [{ ...updatedExpense, id: crypto.randomUUID() }, ...current],
        );
        notify(expense ? "Expense updated." : "Expense added.");
      },
    });
  }

  function removeExpense(expense) {
    openDialog({
      title: `Remove ${expense.name}?`,
      description: "This expense will be removed from your budget.",
      fields: [],
      cancelLabel: "Keep",
      submitLabel: "Remove",
      onSubmit: () => {
        setExpenseList((current) =>
          current.filter((entry) => entry.id !== expense.id),
        );
        notify("Expense removed.");
      },
    });
  }

  return (
    <>
      <PageHeading
        title="Budget Tracker"
        description="Keep an eye on your event and trip expenses."
        action={<PrimaryButton onClick={() => editExpense(null)}>Add expense</PrimaryButton>}
      />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <BudgetOverview spent={spent} totalBudget={48500} />
        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-lg mb-4">Recent expenses</h2>
          {expenseList.map((expense) => (
            <div key={expense.id || expense.name} className="flex items-center gap-3 py-3 border-b last:border-0">
              <div className="bg-violet-100 text-violet-700 rounded-xl p-3">
                <Wallet size={18} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{expense.name}</p>
                <p className="text-xs text-gray-500">{expense.date}</p>
              </div>
              <p className="font-semibold text-sm">
                ₹{Number(expense.amount).toLocaleString("en-IN")}
              </p>
              <button
                onClick={() => editExpense(expense)}
                className="text-xs text-violet-700"
              >
                Edit
              </button>
              <button
                onClick={() => removeExpense(expense)}
                className="text-xs text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          {expenseList.length === 0 && (
            <p className="py-4 text-sm text-gray-500">No expenses recorded yet.</p>
          )}
        </section>
      </div>
    </>
  );
}
