import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";



actor {
  public type Lead = {
    id : Nat;
    name : Text;
    age : Text;
    phone : Text;
    timestamp : Int;
  };

  type LeadDTO = {
    id : Nat;
    name : Text;
    age : Text;
    phone : Text;
    timestamp : Int;
  };

  var nextId = 1;
  let leads = Map.empty<Nat, Lead>();

  func getLeadInternal(id : Nat) : Lead {
    switch (leads.get(id)) {
      case (null) {
        Runtime.trap("Lead with id " # id.toText() # " dows not exist.");
      };
      case (?lead) { lead };
    };
  };

  func toDTO(lead : Lead) : LeadDTO {
    {
      id = lead.id;
      name = lead.name;
      age = lead.age;
      phone = lead.phone;
      timestamp = lead.timestamp;
    };
  };

  public type SubmitLeadDTO = {
    name : Text;
    age : Text;
    phone : Text;
    timestamp : Int;
  };

  public shared ({ caller }) func submitLead(lead : SubmitLeadDTO) : async () {
    let id = nextId;
    let newLead : Lead = {
      id;
      name = lead.name;
      age = lead.age;
      phone = lead.phone;
      timestamp = Time.now();
    };
    leads.add(id, newLead);
    nextId += 1;
  };

  public query ({ caller }) func getLead(id : Nat) : async LeadDTO {
    let lead = getLeadInternal(id);
    toDTO(lead);
  };

  public query ({ caller }) func getLeads() : async [LeadDTO] {
    leads.values().toArray().map(toDTO);
  };

  public shared ({ caller }) func clearLeads() : async () {
    leads.clear();
  };

  public query ({ caller }) func getLeadCount() : async Nat {
    leads.size();
  };
};
