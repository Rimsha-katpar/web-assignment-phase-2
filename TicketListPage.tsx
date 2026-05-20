import type { Ticket } from "../types/ticket";
import TicketCard from "../components/TicketCard";

type TicketListPageProps = {
  tickets: Ticket[];
  onDelete: (id: number) => void;
  onEdit: (ticket: Ticket) => void;
};

const TicketListPage = ({ tickets, onDelete, onEdit }: TicketListPageProps) => {
  return (
    <div className="page">
      <div className="page-title">
        <h2>Ticket List</h2>
        <p className="muted">{tickets.length} ticket{tickets.length !== 1 ? "s" : ""} found</p>
      </div>

      <div className="ticket-list">
        {tickets.length === 0 ? (
          <div className="empty-state">
            <p>No tickets yet. <a href="/create">Create one!</a></p>
          </div>
        ) : (
          tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TicketListPage;