/* Uniframe portal v2 · Dutch for the SME session (UF-103, 30 Nov).
   The screens are written in English; with the language set to Nederlands every visible text node, placeholder,
   title and label is swapped after it is drawn. Mails, quotes and article names are Dutch already and are left alone.
   Exact strings first, then patterns for text with numbers and names. */
(() => {
const MAAND = { Jan: 'jan', Feb: 'feb', Mar: 'mrt', Apr: 'apr', May: 'mei', Jun: 'jun', Jul: 'jul', Aug: 'aug', Sep: 'sep', Oct: 'okt', Nov: 'nov', Dec: 'dec' };
const NL = {
  // menu and chrome
  'Today': 'Vandaag', 'Inbox': 'Inbox', 'Projects': 'Projecten', 'Quotes': 'Offertes', 'Purchasing': 'Inkoop', 'Planning': 'Planning', 'Invoices': 'Facturen',
  'Customers and suppliers': 'Klanten en leveranciers', 'Articles': 'Artikelen', 'Activity': 'Activiteit', 'Settings': 'Instellingen', 'Shortcuts': 'Sneltoetsen',
  'Search a job, document number or customer': 'Zoek een project, documentnummer of klant', 'Search jobs': 'Zoek projecten', 'Main': 'Hoofdmenu', 'Decision': 'Beslissing',
  'Hide menu': 'Menu verbergen', 'Hide menu ([)': 'Menu verbergen ([)', 'Show menu': 'Menu tonen', 'Hide panel': 'Paneel verbergen', 'Hide panel (])': 'Paneel verbergen (])', 'Show panel': 'Paneel tonen', 'Show panel (])': 'Paneel tonen (])',
  'Pick a row': 'Kies een rij', 'Main button': 'Hoofdknop', 'Choose an answer': 'Kies een antwoord', 'Hide the side panels': 'Zijpanelen verbergen', 'Search': 'Zoeken', 'Close a pop-up': 'Pop-up sluiten',
  'Log out': 'Uitloggen', 'Language': 'Taal', 'Sales': 'Verkoop', 'Where you are': 'Waar je bent', 'Job stage': 'Fase van het project',
  'Agent working': 'Agent werkt', 'Agent paused': 'Agent gepauzeerd', 'Mail not connected': 'Mail niet verbonden', 'Agent and mail status. Opens Settings': 'Status van agent en mail. Opent Instellingen',
  'Click to change': 'Klik om te wijzigen', 'Change value': 'Waarde wijzigen', 'Undo': 'Ongedaan maken', 'Cancel': 'Annuleren', 'Send': 'Versturen', 'Save': 'Opslaan', 'Nothing to do': 'Niets te doen', 'Nothing to open': 'Niets te openen', 'Nothing selected.': 'Niets geselecteerd.',
  // list tools
  'Filter': 'Filter', 'Only rows with a warning': 'Alleen rijen met een waarschuwing', 'Longest waiting': 'Langst wachtend', 'Newest first': 'Nieuwste eerst', 'Oldest first': 'Oudste eerst',
  'Name, A to Z': 'Naam, A tot Z', 'Name, Z to A': 'Naam, Z tot A', 'Sender, A to Z': 'Afzender, A tot Z', 'Receiver, A to Z': 'Ontvanger, A tot Z', 'Last change': 'Laatste wijziging', 'Customer, A to Z': 'Klant, A tot Z', 'Customer, Z to A': 'Klant, Z tot A',
  'Job number, high to low': 'Projectnummer, hoog naar laag', 'Oldest change first': 'Oudste wijziging eerst', 'Amount, high to low': 'Bedrag, hoog naar laag', 'Delivery date': 'Leverdatum', 'Supplier, A to Z': 'Leverancier, A tot Z', 'Supplier, Z to A': 'Leverancier, Z tot A',
  'Due date': 'Vervaldatum', 'Customers first': 'Klanten eerst', 'Code': 'Code', 'Article, A to Z': 'Artikel, A tot Z', 'Article, Z to A': 'Artikel, Z tot A', 'Cost, high to low': 'Kostprijs, hoog naar laag', 'Week': 'Week',
  'Search in Today': 'Zoek in Vandaag', 'Search mail': 'Zoek mail', 'Search sent mail': 'Zoek verstuurde mail', 'Search customer, project or job number': 'Zoek klant, project of projectnummer', 'Search quotes': 'Zoek offertes', 'Search purchases': 'Zoek inkoop',
  'Search invoices': 'Zoek facturen', 'Search name, city or e-mail': 'Zoek naam, plaats of e-mail', 'Search code, article or supplier': 'Zoek code, artikel of leverancier', 'Search activity': 'Zoek activiteit',
  'No match. Clear the search or the filter.': 'Niets gevonden. Wis de zoekterm of het filter.',
  // groups and labels
  'Needs you': 'Voor jou', 'Due today': 'Vandaag af', 'Handled by the agent': 'Afgehandeld door de agent', 'Waiting for the customer': 'Wacht op de klant', 'Open': 'Open', 'Paid': 'Betaald', 'Sent': 'Verstuurd', 'Other': 'Overig',
  'Documents': 'Documenten', 'Document': 'Document', 'Number': 'Nummer', 'Status': 'Status', 'Notes': 'Notities', 'Note': 'Notitie', 'Files': 'Bestanden', 'File': 'Bestand',
  'Stage': 'Fase', 'Category': 'Categorie', 'Contact': 'Contactpersoon', 'Next step': 'Volgende stap', 'Total excl. VAT': 'Totaal excl. btw', 'Cost': 'Kostprijs', 'Margin': 'Marge', 'Margin %': 'Marge %', 'Total': 'Totaal', 'Quantity': 'Aantal', 'Line': 'Regel', 'Nr': 'Nr', 'Unit': 'Eenheid', 'Article': 'Artikel', 'Source': 'Bron', 'Price date': 'Prijsdatum',
  'Supplier': 'Leverancier', 'Suppliers': 'Leveranciers', 'Customers': 'Klanten', 'Customer': 'Klant', 'All': 'Alle', 'Users': 'Gebruikers', 'Address': 'Adres', 'Week 5': 'Week 5', 'Was due': 'Vervallen op', 'Reminders': 'Herinneringen', 'Amount incl. VAT': 'Bedrag incl. btw', 'Changed': 'Gewijzigd', 'From': 'Van', 'To': 'Aan', 'Subject': 'Onderwerp', 'Message': 'Bericht', 'Why': 'Waarom', 'Step': 'Stap',
  'Offices': 'Kantoren', 'Education': 'Onderwijs', 'Healthcare': 'Zorg', 'Sport': 'Sport', 'Retail': 'Retail',
  'Request': 'Aanvraag', 'Calculation': 'Calculatie', 'Quote': 'Offerte', 'Order': 'Order', 'Ready to ship': 'Klaar voor levering', 'Delivered': 'Geleverd', 'Invoiced': 'Gefactureerd', 'Delivery note': 'Pakbon', 'Delivery week': 'Leverweek',
  'Invoice, deposit 30 %': 'Factuur, aanbetaling 30 %', 'Invoice, final 70 %': 'Factuur, eind 70 %', 'Purchase, Metaalwerk Veenendaal': 'Inkoop, Metaalwerk Veenendaal', 'Purchase, Deurenfabriek Oost': 'Inkoop, Deurenfabriek Oost', 'Purchase, Glas Centrum Nederland': 'Inkoop, Glas Centrum Nederland',
  'open': 'open', 'show': 'tonen', 'today': 'vandaag', 'set by owner': 'ingesteld door eigenaar', 'own team': 'eigen team', 'Own team': 'Eigen team', 'Own team, no order': 'Eigen team, geen inkoop', 'priced lines only': 'alleen geprijsde regels', 'not recorded yet': 'nog niet vastgelegd', 'no phone on file': 'geen telefoonnummer bekend', 'ask Joost': 'vraag Joost', 'Not set': 'Niet ingesteld',
  // tags
  "Couldn't read": 'Niet leesbaar', 'Overdue': 'Te laat', 'Supplier late': 'Leverancier te laat', 'Needs a person': 'Mens nodig', 'Late': 'Te laat', 'Conflict': 'Conflict', 'At risk': 'Risico', 'No reply 14 d+': 'Geen antwoord 14 d+', 'Not connected': 'Niet verbonden', 'Paused': 'Gepauzeerd',
  'Suggestion': 'Voorstel', 'Cancelled': 'Geannuleerd', 'Withdrawn': 'Ingetrokken', 'To invoice': 'Te factureren', 'New': 'Nieuw', 'undone': 'ongedaan', 'Verify': 'Controleren', 'New request': 'Nieuwe aanvraag', 'Customer reply': 'Antwoord klant', 'Purchase': 'Inkoop',
  // agent labels on mail
  'Accepted + 2 doors': 'Akkoord + 2 deuren', 'Revision R2 made': 'Revisie R2 gemaakt', 'Complaint, stopped': 'Klacht, gestopt', 'Project made': 'Project gemaakt', 'Calculation made': 'Calculatie gemaakt', 'Newsletter': 'Nieuwsbrief', 'Notice': 'Melding',
  'Question, reply drafted': 'Vraag, antwoord klaar', 'Date confirmed, nothing to do': 'Datum bevestigd, niets te doen', 'New request, reply drafted': 'Nieuwe aanvraag, antwoord klaar', 'Reply, nothing to do': 'Antwoord, niets te doen', 'Not sorted, agent paused': 'Niet gesorteerd, agent gepauzeerd',
  // confidence (AX2)
  'Agent is sure.': 'Agent is zeker.', 'Please check.': 'Controleer dit.', 'Needs a person.': 'Mens nodig.', 'Agent could not read it.': 'Agent kon het niet lezen.',
  'Address is unknown and transport has no price.': 'Adres is onbekend en transport heeft geen prijs.', 'Mail and door schedule disagree: 4 or 5 doors.': 'Mail en deurstaat verschillen: 4 of 5 deuren.',
  'New date and order number read from the supplier mail.': 'Nieuwe datum en ordernummer gelezen uit de mail van de leverancier.', 'A complaint. The agent never acts alone on these.': 'Een klacht. Hier handelt de agent nooit alleen.',
  'Quote number and "2 deuren extra" read from the mail.': 'Offertenummer en "2 deuren extra" gelezen uit de mail.', 'No readable text in the attachment.': 'Geen leesbare tekst in de bijlage.',
  'Exact shows it unpaid, 13 days after the due date.': 'Exact toont hem onbetaald, 13 dagen na de vervaldatum.', 'Date confirmed by Metaalwerk.': 'Datum bevestigd door Metaalwerk.', 'Delivered and signed; 70 % by the payment terms.': 'Geleverd en getekend; 70 % volgens de betaalafspraak.',
  // Today and Inbox
  'Monday 23 Nov': 'Maandag 23 nov', 'Nothing needs you. The agent handles the routine.': 'Niets voor jou. De agent doet het routinewerk.', 'Nothing due.': 'Niets af vandaag.', 'All done for today': 'Alles gedaan voor vandaag', 'Back to Today': 'Terug naar Vandaag',
  'New mail': 'Nieuwe mail', 'Archive': 'Archiveren', 'Not work': 'Geen werk', 'This is work': 'Dit is werk', 'Open in Gmail': 'Openen in Gmail', 'Hide other mail': 'Overige mail verbergen', 'Answered': 'Beantwoord', 'Done.': 'Klaar.',
  'Send reply': 'Antwoord versturen', 'Nothing sent yet. Mails you send from the portal show here.': 'Nog niets verstuurd. Mails die je vanuit het portaal stuurt staan hier.', 'Sent mail': 'Verstuurde mail', 'Everything you send from the portal: quotes, reminders, replies.': 'Alles wat je vanuit het portaal stuurt: offertes, herinneringen, antwoorden.',
  '1 page, scanned. No text the agent can read.': '1 pagina, gescand. Geen tekst die de agent kan lezen.', 'Reconnect': 'Opnieuw verbinden', 'Resume': 'Hervatten',
  'Mail still arrives, but nothing is sorted, read or drafted until you resume.': 'Mail komt nog binnen, maar niets wordt gesorteerd, gelezen of voorbereid tot je hervat.',
  'No new mail comes in. Reconnect as arjan@uniframe.nl, or ask Joost for access.': 'Er komt geen nieuwe mail binnen. Verbind opnieuw als arjan@uniframe.nl, of vraag Joost om toegang.',
  // Today rows
  'Wallsz': 'Wallsz', 'Politie KPLD: agent made R2 with 9 doors': 'Politie KPLD: agent maakte R2 met 9 deuren', 'Glass late, customer not told yet: week 51': 'Glas te laat, klant weet het nog niet: week 51', 'glass late, customer not told yet: week 51': 'glas te laat, klant weet het nog niet: week 51',
  'Complaint: scratch on a door, reply drafted': 'Klacht: kras op een deur, antwoord klaar', 'complaint: scratch on a door, reply drafted': 'klacht: kras op een deur, antwoord klaar', 'New request: 12 m glass wall, 4 or 5 doors?': 'Nieuwe aanvraag: 12 m glazen wand, 4 of 5 deuren?', 'new request: 12 m glass wall, 4 or 5 doors?': 'nieuwe aanvraag: 12 m glazen wand, 4 of 5 deuren?',
  'Accepts the quote with 2 extra doors': 'Akkoord met de offerte, 2 deuren extra', 'accepts the quote with 2 extra doors': 'akkoord met de offerte, 2 deuren extra', "The agent couldn't read the attachment: a scanned page": 'De agent kon de bijlage niet lezen: een gescande pagina', "the agent couldn't read the attachment: a scanned page": 'de agent kon de bijlage niet lezen: een gescande pagina',
  'Delivered: final invoice 70 % is ready': 'Geleverd: eindfactuur 70 % staat klaar', 'Invoice 13 days overdue, reminder 1 sent': 'Factuur 13 dagen te laat, herinnering 1 verstuurd', 'invoice 13 days overdue, reminder 1 sent': 'factuur 13 dagen te laat, herinnering 1 verstuurd', 'Frames arrive 2 Dec': 'Kozijnen komen 2 dec', 'frames arrive 2 Dec': 'kozijnen komen 2 dec',
  // rails
  'Add the address first': 'Eerst het adres invullen', 'Price transport first': 'Eerst transport prijzen', 'Approve and send R2': 'Goedkeuren en R2 versturen', 'Use Kanaalweg 9': 'Kanaalweg 9 gebruiken', 'Type another': 'Ander adres typen', 'Use € 450': '€ 450 gebruiken', 'Keep € 0': '€ 0 houden',
  'Address says "Onbekend". Wallsz\'s last job used Kanaalweg 9, Utrecht.': 'Adres is "Onbekend". Het vorige project van Wallsz gebruikte Kanaalweg 9, Utrecht.', "Transport has no price. Wallsz's last job paid € 450.": 'Transport heeft geen prijs. Het vorige project van Wallsz betaalde € 450.',
  'Open the quote': 'Offerte openen', 'Open the request': 'Aanvraag openen', 'Open the job': 'Project openen', 'Open the order': 'Order openen', 'Open the purchase': 'Inkoop openen', 'Open the invoice': 'Factuur openen', 'Open the invoices': 'Facturen openen', 'Open the calculation': 'Calculatie openen',
  'Use 4': '4 gebruiken', 'Use 5': '5 gebruiken', 'Pick 4 or 5 doors first': 'Kies eerst 4 of 5 deuren', 'Doors: the mail says 4, the door schedule says 5.': 'Deuren: de mail zegt 4, de deurstaat zegt 5.', 'De Graaf: new request': 'De Graaf: nieuwe aanvraag', 'The agent read 7 of 8 fields. The doors don\'t match.': 'De agent las 7 van 8 velden. De deuren kloppen niet.',
  'Kantoorverdieping, Stationsplein 4, Utrecht': 'Kantoorverdieping, Stationsplein 4, Utrecht', 'The agent prices the lines. Nothing is sent.': 'De agent prijst de regels. Er wordt niets verstuurd.',
  'Bentacera: glass is late': 'Bentacera: glas is te laat', 'Glass': 'Glas', 'Bentacera gets it': 'Bentacera krijgt het', 'Mail to Ruben Aalbers': 'Mail aan Ruben Aalbers', 'Send update': 'Update versturen', 'Also moves order V2611-001 to week 51': 'Zet order V2611-001 ook naar week 51',
  'De Graaf: complaint': 'De Graaf: klacht', 'Reply to Marloes': 'Antwoord aan Marloes', 'Open the project': 'Project openen', 'Hoekstra: accepts the quote': 'Hoekstra: akkoord met de offerte', 'Doors and hinge sets': 'Deuren en hang- en sluitwerk', 'Montage': 'Montage',
  'Make order with 10 doors': 'Order maken met 10 deuren', 'Opens order V2611-007. You pick the week there.': 'Opent order V2611-007. Daar kies je de week.', 'Wallsz: overdue': 'Wallsz: te laat', 'Send reminder 2 now': 'Herinnering 2 nu versturen', 'Reminder 2 sent': 'Herinnering 2 verstuurd', 'Add phone': 'Telefoon toevoegen',
  'Metaalwerk Veenendaal: on its way': 'Metaalwerk Veenendaal: onderweg', 'Arrives': 'Komt', 'Mark as received': 'Markeren als ontvangen', 'When the frames are in. The delivery check then opens.': 'Als de kozijnen binnen zijn. Daarna opent de levercontrole.',
  "Bentacera: the agent couldn't read this": 'Bentacera: de agent kon dit niet lezen', 'What is this mail?': 'Wat is deze mail?', 'About order V2611-001': 'Over order V2611-001', 'A new request': 'Een nieuwe aanvraag', 'Pick what this is first': 'Kies eerst wat dit is', 'Open the mail and the scan': 'Open de mail en de scan', 'Open job': 'Lopend project',
  'Send final invoice': 'Eindfactuur versturen', 'To marloes@degraaf-interieur.nl, copy to the accountant': 'Aan marloes@degraaf-interieur.nl, kopie naar de accountant', 'Payment': 'Betaling', '70 % on delivery': '70 % bij levering',
  // request (AX1)
  'The mail': 'De mail', 'What the agent read': 'Wat de agent las', 'Show the sentence in the mail': 'Toon de zin in de mail', 'In the mail': 'In de mail', "agent's guess": 'gok van de agent', 'changed by you': 'gewijzigd door jou', 'Change': 'Wijzigen',
  'Doors': 'Deuren', 'Site': 'Locatie', 'Wall': 'Wand', 'Folie': 'Folie', 'Wanted': 'Gewenst', '4 or 5?': '4 of 5?', 'March, week 11': 'Maart, week 11', 'Matte, eye level': 'Mat, ooghoogte', '12 m, h 3000 mm': '12 m, h 3000 mm',
  'The customer withdrew this request': 'De klant heeft deze aanvraag ingetrokken', 'Close the request?': 'Aanvraag sluiten?', 'Close the request': 'Aanvraag sluiten', 'Reopen': 'Heropenen', 'De Graaf: request closed': 'De Graaf: aanvraag gesloten',
  'Project stopped by the customer': 'Project gestopt door de klant', 'Chose another supplier': 'Andere leverancier gekozen', 'Budget not approved': 'Budget niet goedgekeurd', 'De Graaf, Kantoorverdieping. The job closes and leaves Today. Nothing is sent to the customer.': 'De Graaf, Kantoorverdieping. Het project sluit en verdwijnt uit Vandaag. Er gaat niets naar de klant.',
  // calculation
  'De Graaf: calculation': 'De Graaf: calculatie', 'Not final: the folie has no price yet': 'Niet definitief: de folie heeft nog geen prijs', 'Priced from Articles': 'Geprijsd uit Artikelen', 'Matte folie is not in the catalogue.': 'Matte folie staat niet in de catalogus.', 'Cost per m1 (12 m1)': 'Kostprijs per m1 (12 m1)',
  'Also save to Articles': 'Ook opslaan in Artikelen', 'Add the folie price first': 'Eerst de folieprijs invullen', 'Make quote': 'Offerte maken', 'Opens quote O2611-013. Nothing is sent.': 'Opent offerte O2611-013. Er wordt niets verstuurd.', 'Add price': 'Prijs invullen',
  'Matte folie, band op ooghoogte: no price yet': 'Matte folie, band op ooghoogte: nog geen prijs',
  // quotes and exits (UX2)
  'Nothing to check.': 'Niets te controleren.', 'No quotes out.': 'Geen offertes uitstaand.', 'Check it before it goes out': 'Controleer hem voordat hij weggaat', 'R2 made by the agent, check it before it goes out': 'R2 gemaakt door de agent, controleer hem voordat hij weggaat',
  'Approve and send': 'Goedkeuren en versturen', 'Mark as lost': 'Markeren als verloren', 'Send a reminder': 'Herinnering versturen', 'Send the reminder': 'De herinnering versturen', 'Lost': 'Verloren',
  'Price too high': 'Prijs te hoog', 'Project stopped': 'Project gestopt', 'No reply, quote expired': 'Geen antwoord, offerte verlopen', 'Address missing': 'Adres ontbreekt', 'no price': 'geen prijs',
  // order
  'Order materials from 2 suppliers': 'Materiaal bestellen bij 2 leveranciers', 'Hoekstra: supplier orders': 'Hoekstra: inkooporders', '2 mails, one per supplier': '2 mails, één per leverancier', 'Which week? The customer wants February.': 'Welke week? De klant wil februari.',
  'Notes from the customer': 'Notities van de klant', 'Hoekstra: ordered': 'Hoekstra: besteld', 'The agent chases late suppliers and logs it.': 'De agent zit late leveranciers achter de broek en logt het.', 'sent': 'verstuurd',
  'Pause': 'Pauzeren', 'Cancel order': 'Order annuleren', 'Pause the order': 'Order pauzeren', 'Cancel the order': 'Order annuleren', 'Resume the order': 'Order hervatten', 'Save change': 'Wijziging opslaan', 'What happens': 'Wat er gebeurt', 'What did the customer ask?': 'Wat vroeg de klant?',
  'No supplier orders sent yet: nothing to undo there.': 'Nog geen inkooporders verstuurd: daar valt niets terug te draaien.', 'No invoice yet.': 'Nog geen factuur.', 'Quote O2611-007 stays accepted.': 'Offerte O2611-007 blijft geaccepteerd.',
  'Quote O2611-007 goes back to "Accepted, cancelled".': 'Offerte O2611-007 gaat naar "Geaccepteerd, geannuleerd".', 'Only a person can cancel an order. You can undo it for 10 s and in Activity.': 'Alleen een mens kan een order annuleren. Je kunt het 10 s en in Activiteit ongedaan maken.',
  'Hold or cancel mails to the suppliers are drafted on Today.': 'Mails aan de leveranciers om te stoppen staan klaar op Vandaag.', 'No supplier orders were sent.': 'Er zijn geen inkooporders verstuurd.',
  'e.g. building permit delayed': 'bijv. bouwvergunning vertraagd', 'e.g. project cancelled by the client': 'bijv. project geannuleerd door de opdrachtgever', 'e.g. phone 24 Nov: start one week later': 'bijv. telefoon 24 nov: een week later starten',
  // projects and job page
  'Open the job': 'Project openen', 'Every document, note and file of this job': 'Elk document, elke notitie en elk bestand van dit project', 'Set by the agent. Change': 'Ingesteld door de agent. Wijzigen', 'Waiting for': 'Wacht op', '2 answers from Hoekstra': '2 antwoorden van Hoekstra',
  'No open job in this category.': 'Geen lopend project in deze categorie.', 'No documents yet. They appear here as the job moves on.': 'Nog geen documenten. Ze verschijnen hier als het project verder gaat.', 'No notes. Add what you heard on the phone or saw on site.': 'Geen notities. Voeg toe wat je aan de telefoon hoorde of op locatie zag.',
  'No files yet.': 'Nog geen bestanden.', 'Hide finished documents': 'Afgeronde documenten verbergen', 'Check delivery': 'Levering controleren', 'Go to the final invoice': 'Naar de eindfactuur', 'Opens the delivery checklist': 'Opent de levercontrole', 'Delivery check': 'Levercontrole', 'Wait for payment': 'Wachten op betaling',
  'Answer the complaint': 'Klacht beantwoorden', 'Open issue: complaint about a scratch on the door of room 3. A reply is drafted.': 'Open punt: klacht over een kras op de deur van kamer 3. Een antwoord staat klaar.', '1 line: steel frames': '1 regel: stalen kozijnen', 'nothing missing': 'niets ontbreekt',
  'Entrance stays open during fitting; fitters use the back door.': 'Entree blijft open tijdens de montage; monteurs gebruiken de achterdeur.', 'Scratch on the door of room 3. Photo in Files.': 'Kras op de deur van kamer 3. Foto in Bestanden.',
  'The mail says 4 doors, the door schedule shows 5. Ask or pick.': 'De mail zegt 4 deuren, de deurstaat toont 5. Vraag het of kies.', 'Complaint: scratch on a door': 'Klacht: kras op een deur', 'Doors received from Deurenfabriek Oost': 'Deuren ontvangen van Deurenfabriek Oost', 'Quote accepted, order V2611-002': 'Offerte akkoord, order V2611-002',
  'Agent recorded the request, 8 of 9 fields read': 'Agent legde de aanvraag vast, 8 van 9 velden gelezen', 'Mail from Daan Verhoeven, forward from Marloes de Graaf': 'Mail van Daan Verhoeven, doorgestuurd van Marloes de Graaf', '23 Nov, forward from Marloes de Graaf': '23 nov, doorgestuurd van Marloes de Graaf',
  'Notes are for what a person heard or saw. Facts the portal calculates with go in the fields.': 'Notities zijn voor wat iemand hoorde of zag. Feiten waarmee het portaal rekent horen in de velden.', 'What you heard on the phone or saw on site': 'Wat je aan de telefoon hoorde of op locatie zag', 'Save note': 'Notitie opslaan',
  'Request, agent asked 2 questions': 'Aanvraag, agent stelde 2 vragen', 'Quote R2 to check': 'Offerte R2 te controleren', 'Quote R2 sent': 'Offerte R2 verstuurd', 'Quote accepted, no order yet': 'Offerte akkoord, nog geen order', 'Order, materials ordered': 'Order, materiaal besteld', 'Ready to ship, 1 line open': 'Klaar voor levering, 1 regel open',
  'Delivered, invoice to send': 'Geleverd, factuur te versturen', 'Invoiced, final sent': 'Gefactureerd, eindfactuur verstuurd', 'Order, glass is late': 'Order, glas is te laat', 'Order, moved to week 51': 'Order, verplaatst naar week 51', 'Invoiced, 13 days overdue': 'Gefactureerd, 13 dagen te laat',
  'Lost, they chose a cheaper supplier': 'Verloren, ze kozen een goedkopere leverancier', 'Quote sent today': 'Offerte vandaag verstuurd', 'Calculation, folie to price': 'Calculatie, folie te prijzen', 'Request, 4 or 5 doors?': 'Aanvraag, 4 of 5 deuren?', 'Quote sent 4 Nov, no reply': 'Offerte verstuurd 4 nov, geen antwoord',
  // purchasing, planning, delivery, invoices
  'Nothing late.': 'Niets te laat.', 'The agent chased Glas Centrum on 21 Nov. See the log': 'De agent zat Glas Centrum op 21 nov achter de broek. Bekijk het logboek', 'Load per week': 'Bezetting per week', 'Press a week to see its days': 'Druk op een week om de dagen te zien', 'Own-factory lines': 'Regels eigen fabriek',
  'In production': 'In productie', 'Waits for quote': 'Wacht op offerte', 'Ready': 'Klaar', 'Mark ready': 'Markeren als klaar', 'Ready ✓': 'Klaar ✓', 'Starts when the quote is accepted': 'Start als de offerte akkoord is', 'Factory hours per week:': 'Fabrieksuren per week:', 'Closed': 'Gesloten',
  '. Booked hours are estimated from the order lines until the factory logs real hours.': '. Geboekte uren zijn geschat uit de orderregels tot de fabriek echte uren logt.', 'De Graaf: frames check before delivery': 'De Graaf: kozijnen controleren voor levering', 'De Graaf: load the truck for week 50': 'De Graaf: vrachtwagen laden voor week 50',
  'Systeemwand production': 'Productie systeemwand', 'Frames and doors, prep': 'Kozijnen en deuren, voorbereiding', 'glass late: week 51?': 'glas te laat: week 51?', 'moved to week 51': 'verplaatst naar week 51',
  'De Graaf: 1 line still on its way': 'De Graaf: 1 regel nog onderweg', 'Steel frames arrive 2 Dec. Week 50 still fits.': 'Stalen kozijnen komen 2 dec. Week 50 past nog.', 'Shipping now means a second trip on 2 Dec.': 'Nu leveren betekent een tweede rit op 2 dec.', 'Ship what is in anyway': 'Toch leveren wat er is',
  'Waiting for 1 line (2 Dec)': 'Wacht op 1 regel (2 dec)', 'Time window and driver': 'Tijdvak en chauffeur', 'De Graaf: everything is in': 'De Graaf: alles is binnen', 'Who signed the delivery note?': 'Wie tekende de pakbon?', 'Name': 'Naam', 'Add photo of the signed note': 'Foto van de getekende pakbon toevoegen', 'Confirm delivery': 'Levering bevestigen',
  'Dated today. The final invoice (70 %) gets ready.': 'Gedateerd vandaag. De eindfactuur (70 %) wordt klaargezet.', 'De Graaf: delivered': 'De Graaf: geleverd', 'Purchase I2611-002-2': 'Inkoop I2611-002-2',
  'Overdue, F2610-004': 'Te laat, F2610-004', 'Final invoice F2610-004, Offices, Kanaalweg 9': 'Eindfactuur F2610-004, Kantoren, Kanaalweg 9', 'Final invoice, reminder 1 sent': 'Eindfactuur, herinnering 1 verstuurd', 'final invoice, reminder 1 sent': 'eindfactuur, herinnering 1 verstuurd',
  'Nothing to do. The agent sends reminders on its own and copies the accountant.': 'Niets te doen. De agent stuurt zelf herinneringen en zet de accountant in kopie.', '13 days ago': '13 dagen geleden', '1 sent': '1 verstuurd', '2nd by the agent on 27 Nov': '2e door de agent op 27 nov',
  // relations and articles
  'New purchase': 'Nieuwe inkoop', 'Opens a new mail to Paul Terlouw': 'Opent een nieuwe mail aan Paul Terlouw', 'Add article': 'Artikel toevoegen', 'Add an article': 'Een artikel toevoegen', 'Prices used in every calculation': 'Prijzen voor elke calculatie', 'Save price': 'Prijs opslaan',
  'New calculations only. Open ones keep their price.': 'Alleen nieuwe calculaties. Open calculaties houden hun prijs.', 'Cost per m1': 'Kostprijs per m1', 'No match. Try a city or part of a name.': 'Niets gevonden. Probeer een plaats of een deel van een naam.',
  // activity (AX5)
  'What the agent learned from you': 'Wat de agent van jou leerde', 'What the agent learned': 'Wat de agent leerde', 'Forget this': 'Vergeet dit', 'It uses this on new mail from now on. Forget it if it was a one-off.': 'Dit gebruikt de agent vanaf nu bij nieuwe mail. Vergeet het als het eenmalig was.',
  'Newsletters go to Other mail': 'Nieuwsbrieven gaan naar Overige mail', 'newsletters go to Other mail': 'nieuwsbrieven gaan naar Overige mail', '"akkoord, maar…" is read as accepted with changes': '"akkoord, maar…" wordt gelezen als akkoord met wijzigingen', 'Agent, this week': 'Agent, deze week', 'You, today': 'Jij, vandaag',
  'Undo this action': 'Deze actie ongedaan maken', 'Undo this': 'Dit ongedaan maken', 'Drafted 2 questions to Bouwbedrijf Hoekstra': '2 vragen voorbereid aan Bouwbedrijf Hoekstra', 'Chased Glas Centrum Nederland about I2611-001-1': 'Glas Centrum Nederland nagebeld over I2611-001-1',
  'Made revision R2 of C2611-009 after a customer mail': 'Revisie R2 van C2611-009 gemaakt na een mail van de klant', 'Sent reminder 1 for F2610-004 to Wallsz': 'Herinnering 1 voor F2610-004 aan Wallsz verstuurd', 'Matched purchase invoice of Deurenfabriek Oost to I2611-002-1': 'Inkoopfactuur van Deurenfabriek Oost gekoppeld aan I2611-002-1',
  // settings (AX3, AX4)
  'Agent and mail': 'Agent en mail', 'What the agent may do': 'Wat de agent mag doen', 'The agent': 'De agent', 'Mail': 'Mail', 'Working': 'Werkt', 'Last run': 'Laatste ronde', '14 mails read, 11 handled': '14 mails gelezen, 11 afgehandeld', 'Pause the agent': 'Agent pauzeren', 'Resume the agent': 'Agent hervatten',
  'Reads every mail, prepares work, and does alone only what the rules below allow.': 'Leest elke mail, bereidt werk voor en doet alleen zelf wat de regels hieronder toestaan.', 'Everyone sees a banner on Today and Inbox while it is paused.': 'Iedereen ziet een melding op Vandaag en Inbox zolang hij gepauzeerd is.',
  'It reads the mail that came in while it was paused.': 'Hij leest de mail die binnenkwam tijdens de pauze.', 'Disconnect mail': 'Mail loskoppelen', 'Reconnect mail': 'Mail opnieuw verbinden', 'Connected': 'Verbonden', 'Shows a red banner on Today and Inbox.': 'Toont een rode melding op Vandaag en Inbox.', 'Google asks you to sign in again.': 'Google vraagt je opnieuw in te loggen.',
  'To see what everyone sees when mail stops, disconnect it here. Reconnect brings it back.': 'Om te zien wat iedereen ziet als de mail stopt, koppel hem hier los. Opnieuw verbinden zet hem terug.', 'Gmail, arjan@uniframe.nl. Copies of invoices go to the accountant.': 'Gmail, arjan@uniframe.nl. Kopieën van facturen gaan naar de accountant.',
  'Quotes': 'Offertes', 'Customer replies': 'Antwoorden aan klanten', 'Supplier chases': 'Leveranciers nabellen', 'Payment reminders': 'Betaalherinneringen', 'Always ask': 'Altijd vragen', 'Ask me first': 'Eerst aan mij vragen', 'Do it alone, show in log': 'Zelf doen, tonen in logboek',
  'Quotes: always ask': 'Offertes: altijd vragen', 'Every quote waits for Joost or Arjan to approve it. The agent drafts, never sends. Only Joost can change this.': 'Elke offerte wacht op goedkeuring van Joost of Arjan. De agent bereidt voor en verstuurt nooit. Alleen Joost kan dit wijzigen.', 'Locked by the owner': 'Vergrendeld door de eigenaar',
  'What the agent may do here.': 'Wat de agent hier mag doen.', 'The agent may': 'De agent mag', 'Drafts wait for you on Today': 'Concepten wachten op Vandaag', 'Acts alone, logged in Agent activity': 'Handelt zelf, gelogd in Activiteit',
  'Customer replies: let it send alone?': 'Antwoorden aan klanten: zelf laten versturen?', 'The agent earned this: you sent its last 10 drafts without changing a word.': 'De agent heeft dit verdiend: je verstuurde zijn laatste 10 concepten zonder een woord te wijzigen.', '10 of 10 drafts sent unchanged in the last 30 days.': '10 van 10 concepten ongewijzigd verstuurd in de laatste 30 dagen.',
  'Now': 'Nu', 'Still never alone': 'Nog steeds nooit zelf', 'complaints, discounts, cancellations': 'klachten, kortingen, annuleringen', 'Let the agent send customer replies alone? You still see every one in Activity and can undo it for 10 s.': 'Mag de agent antwoorden aan klanten zelf versturen? Je ziet ze nog steeds allemaal in Activiteit en kunt ze 10 s ongedaan maken.',
  'Yes, let it': 'Ja, laat hem', 'Not yet': 'Nog niet', 'Choose first': 'Kies eerst', 'Let it send replies alone': 'Laat hem antwoorden zelf versturen', 'Keep asking me': 'Blijf het mij vragen', 'Change it back here at any time.': 'Zet het hier altijd terug.', 'It asks again after 20 more unchanged drafts.': 'Hij vraagt het opnieuw na nog 20 ongewijzigde concepten.',
  'Owner, can change agent power': 'Eigenaar, kan de rechten van de agent wijzigen', 'Sales, quotes and orders': 'Verkoop, offertes en orders',
  // modals
  'New mail': 'Nieuwe mail', 'From arjan@uniframe.nl. It shows in Sent, and you can undo it for 10 s.': 'Van arjan@uniframe.nl. Hij staat in Verstuurd en je kunt hem 10 s ongedaan maken.', 'Save category': 'Categorie opslaan', 'Ship what is in now?': 'Nu leveren wat er is?', 'Ship now': 'Nu leveren',
  'Reconnect Gmail': 'Gmail opnieuw verbinden', 'Continue to Google': 'Verder naar Google', 'Log out?': 'Uitloggen?', 'Drafts are saved. You can log in again at any time.': 'Concepten zijn bewaard. Je kunt altijd opnieuw inloggen.', 'Phone': 'Telefoon', 'Save phone': 'Telefoon opslaan',
  'Add the article': 'Artikel toevoegen', 'e.g. Systeemwand enkel glas, h 2700': 'bijv. Systeemwand enkel glas, h 2700', 'e.g. SW-GL-27': 'bijv. SW-GL-27',
  '"Start februari" and "graag 2 deuren extra"': '"Start februari" en "graag 2 deuren extra"', 'De Graaf: Offices delivery': 'De Graaf: levering kantoren', 'after delivery': 'na levering', 'mail says 4 doors, schedule 5': 'mail zegt 4 deuren, deurstaat 5',
  "Transport has no price. Wallsz's last job paid €\u00a0450.": 'Transport heeft geen prijs. Het vorige project van Wallsz betaalde €\u00a0450.', 'Draft': 'Concept', 'Confirmed': 'Bevestigd', 'Received': 'Ontvangen', 'Invoice matched': 'Factuur gekoppeld',
  // calendar words
  'Mon': 'ma', 'Tue': 'di', 'Wed': 'wo', 'Thu': 'do', 'Fri': 'vr', 'Sat': 'za', 'Nederlands': 'Nederlands', 'English': 'English',
};
const PAT = [
  [/^(Draft|Sent|Confirmed|Received|Invoice matched|Paid), (.+)$/, (m, a, b) => `${NL[a]}, ${tr(b).trim()}`],
  [/^(\w[\w ]*) quote sent$/, (m, a) => `${a}: offerte verstuurd`], [/^(.+): quote sent$/, (m, a) => `${a}: offerte verstuurd`],
  [/^Open (quote|request|order|calculation|ready to ship|delivered|invoiced|paid)(, (\S+))?$/, (m, a, b, c) => 'Open ' + (NL[a.charAt(0).toUpperCase() + a.slice(1)] || a).toLowerCase() + (c ? ', ' + c : '')],
  [/^(Customer|Supplier), (.+)$/, (m, a, b) => `${NL[a]}, ${b}`], [/^[Ff]or (.+)$/, (m, a) => `voor ${a}`], [/^[Dd]eposit 30 %, due (.+)$/, (m, a) => `aanbetaling 30 %, vervalt ${a}`],
  [/^today (\d\d:\d\d)$/, (m, a) => `vandaag ${a}`], [/^Steel frames arrive (.+)\. Week 50 still fits\.(.*)$/, (m, a, b) => `Stalen kozijnen komen ${a}. Week 50 past nog.${b.replace('Purchase', 'Inkoop')}`],
  [/^(\d+) mails: (\d+) need you, (\d+) handled by the agent, (\d+) other(?:, (\d+) archived)?\. Nothing is hidden\.$/, (m, a, b, c, d, e) => `${a} mails: ${b} voor jou, ${c} afgehandeld door de agent, ${d} overig${e ? `, ${e} gearchiveerd` : ''}. Niets is verborgen.`],
  [/^The agent did (\d+) things since Friday\. See all (\d+)$/, (m, a, b) => `De agent deed ${a} dingen sinds vrijdag. Bekijk alle ${b}`],
  [/^waiting (\d+) d$/, (m, a) => `wacht ${a} d`],
  [/^Sort: (.+)$/, (m, a) => 'Sorteren: ' + (NL[a.charAt(0).toUpperCase() + a.slice(1)] || a).toLowerCase()],
  [/^Next: (.+)$/, (m, a) => 'Volgende: ' + a.replace('quote', 'offerte').replace('request', 'aanvraag').replace('complaint', 'klacht').replace('update', 'update').replace('order', 'order').replace('scan', 'scan').replace('invoice', 'factuur').replace('final invoice', 'eindfactuur').replace('purchase', 'inkoop')],
  [/^Week (\d+), now$/, (m, a) => `Week ${a}, nu`], [/^(\d+) % full$/, (m, a) => `${a} % vol`], [/^(\d+) %, full$/, (m, a) => `${a} %, vol`],
  [/^Closed (\d+): (show|hide)$/, (m, a, b) => `Gesloten ${a}: ${b === 'show' ? 'tonen' : 'verbergen'}`], [/^Other mail (\d+): show$/, (m, a) => `Overige mail ${a}: tonen`],
  [/^Showing (\d+) of (\d+)\.$/, (m, a, b) => `${a} van ${b} getoond.`], [/^Show (\d+) more$/, (m, a) => `Toon ${a} meer`], [/^Show (\d+) more \(.*\)$/, (m, a) => `Toon ${a} meer`],
  [/^(\d+) finished documents: show$/, (m, a) => `${a} afgeronde documenten: tonen`],
  [/^Open total (.+) excl\. VAT$/, (m, a) => `Open totaal ${a} excl. btw`],
  [/^(\d+) accepted, (\d+) lost,$/, (m, a, b) => `${a} akkoord, ${b} verloren,`],
  [/^Job (\S+), (.+)$/, (m, a, b) => `Project ${a}, ${b.replace('week', 'week')}`],
  [/^Request (\S+), from mail (.+)$/, (m, a, b) => `Aanvraag ${a}, uit mail ${b}`],
  [/^Calculation (\S+), R(\d+), (\d+) doors$/, (m, a, b, c) => `Calculatie ${a}, R${b}, ${c} deuren`],
  [/^Quote (\S+)$/, (m, a) => `Offerte ${a}`], [/^Quote (\S+), sent$/, (m, a) => `Offerte ${a}, verstuurd`], [/^Quote (\S+) R2, Paul Terlouw$/, (m, a) => `Offerte ${a} R2, Paul Terlouw`],
  [/^Quote (\S+), (sent|not sent yet)(, changed lines are marked)?$/, (m, a, b, c) => `Offerte ${a}, ${b === 'sent' ? 'verstuurd' : 'nog niet verstuurd'}${c ? ', gewijzigde regels zijn gemarkeerd' : ''}`],
  [/^Order (\S+), from quote (\S+) \+ 2 doors$/, (m, a, b) => `Order ${a}, uit offerte ${b} + 2 deuren`],
  [/^Delivery note (\S+), order (\S+), (.+)$/, (m, a, b, c) => `Pakbon ${a}, order ${b}, ${c}`],
  [/^Sent from (\S+), delivery week (\d+)$/, (m, a, b) => `Verstuurd vanaf ${a}, levering week ${b}`],
  [/^Sent to (.+)\. A copy is in your Gmail sent mail\.$/, (m, a) => `Verstuurd aan ${a}. Een kopie staat in je verstuurde mail in Gmail.`],
  [/^(\d+) → (\d+) doors$/, (m, a, b) => `${a} → ${b} deuren`], [/^(\d+) days late$/, (m, a) => `${a} dagen te laat`], [/^(\d+) days ago$/, (m, a) => `${a} dagen geleden`],
  [/^Paid this month: (.+)$/, (m, a) => `Betaald deze maand: ${a}`],
  [/^Cancel order (\S+)\?$/, (m, a) => `Order ${a} annuleren?`], [/^Pause order (\S+)\?$/, (m, a) => `Order ${a} pauzeren?`], [/^Change order (\S+)$/, (m, a) => `Order ${a} wijzigen`],
  [/^Note on (.+)$/, (m, a) => `Notitie bij ${a}`], [/^Straight to: (.+)$/, (m, a) => 'Direct naar: ' + (NL[a] || a)], [/^Now: (\w+)\. ?(.*)$/, (m, a, b) => 'Nu: ' + (NL[a.charAt(0).toUpperCase() + a.slice(1)] || a).toLowerCase() + '. ' + (NL[b] || b)],
  [/^The agent is paused since (\S+)\.$/, (m, a) => `De agent is gepauzeerd sinds ${a}.`], [/^Mail is not connected since (\S+)\.$/, (m, a) => `Mail is niet verbonden sinds ${a}.`],
  [/^Paused since (\S+)$/, (m, a) => `Gepauzeerd sinds ${a}`], [/^Not connected since (\S+)$/, (m, a) => `Niet verbonden sinds ${a}`],
  [/^(Paused|Cancelled) today by Arjan\.$/, (m, a) => `${a === 'Paused' ? 'Gepauzeerd' : 'Geannuleerd'} vandaag door Arjan.`], [/^Withdrawn today\.$/, () => 'Vandaag ingetrokken.'],
  [/^Withdrawn: (.+)$/, (m, a) => `Ingetrokken: ${NL[a] || a}`], [/^Hoekstra: order (paused|cancelled)$/, (m, a) => `Hoekstra: order ${a === 'paused' ? 'gepauzeerd' : 'geannuleerd'}`],
  [/^Order (\S+) (paused|cancelled|resumed)$/, (m, a, b) => `Order ${a} ${{ paused: 'gepauzeerd', cancelled: 'geannuleerd', resumed: 'hervat' }[b]}`],
  [/^Why was quote (\S+) lost\?$/, (m, a) => `Waarom is offerte ${a} verloren?`],
  [/^(.+)\. The reason is kept so you can see later why quotes are lost\. Nothing is sent\.$/, (m, a) => `${a}. De reden wordt bewaard, zodat je later ziet waarom offertes verloren gaan. Er wordt niets verstuurd.`],
  [/^Sent (\d+) days ago, no reply\. A reminder is drafted\.$/, (m, a) => `${a} dagen geleden verstuurd, geen antwoord. Een herinnering staat klaar.`],
  [/^To (\S+@\S+)\. Undo for 10 s\.$/, (m, a) => `Aan ${a}. 10 s ongedaan te maken.`], [/^Mails (.+) to (\S+)\. Undo for 10 s\.$/, (m, a, b) => `Mailt ${a} aan ${b}. 10 s ongedaan te maken.`],
  [/^Offerte (\S+)\.pdf attached\. Undo for 10 s\.$/, (m, a) => `Offerte ${a}.pdf als bijlage. 10 s ongedaan te maken.`], [/^Herinnering 2 to (\S+)$/, (m, a) => `Herinnering 2 aan ${a}`], [/^To (\S+@\S+)$/, (m, a) => `Aan ${a}`],
  [/^sent (.+), (\d+) d$/, (m, a, b) => `verstuurd ${a}, ${b} d`], [/^due (.+)$/, (m, a) => `vervalt ${a}`], [/^arrives? (.+)$/, (m, a) => `komt ${a}`], [/^received (.+)$/, (m, a) => `ontvangen ${a}`], [/^accepted (.+)$/, (m, a) => `akkoord ${a}`],
  [/^lost: (.+)$/, (m, a) => 'verloren: ' + (NL[a.charAt(0).toUpperCase() + a.slice(1)] || a).toLowerCase()], [/^reminder sent today$/, () => 'herinnering vandaag verstuurd'],
  [/^Factory hours per week: (\d+) h$/, (m, a) => `Fabrieksuren per week: ${a} h`], [/^(\d+) h$/, (m, a) => `${a} u`],
  [/^Changed (.+)$/, (m, a) => `Gewijzigd: ${a}`], [/^Quote (\S+) sent$/, (m, a) => `Offerte ${a} verstuurd`], [/^Reminder sent for (\S+)$/, (m, a) => `Herinnering verstuurd voor ${a}`],
  [/^Quote (\S+) marked as lost: (.+)$/, (m, a, b) => `Offerte ${a} gemarkeerd als verloren: ${b}`], [/^Request closed: (.+)$/, (m, a) => `Aanvraag gesloten: ${a}`], [/^Order (\S+) changed: week (\d+), (\d+) doors$/, (m, a, b, c) => `Order ${a} gewijzigd: week ${b}, ${c} deuren`],
  [/^Note saved$/, () => 'Notitie opgeslagen'], [/^Saved$/, () => 'Opgeslagen'], [/^The agent is paused$/, () => 'De agent is gepauzeerd'], [/^The agent is working again$/, () => 'De agent werkt weer'], [/^Mail disconnected$/, () => 'Mail losgekoppeld'], [/^Mail connected(.*)$/, (m, a) => 'Mail verbonden' + a.replace(' as ', ' als ')],
  [/^File added to (.+)$/, (m, a) => `Bestand toegevoegd aan ${a}`], [/^Forgotten(.*)$/, (m, a) => 'Vergeten' + (a ? '. Mail zoals deze gaat terug naar Voor jou' : '')], [/^Undone: (.+)$/, (m, a) => `Ongedaan: ${a}`],
  [/^Category set to (.+)$/, (m, a) => `Categorie ingesteld op ${NL[a] || a}`], [/^Category of (.+)$/, (m, a) => `Categorie van ${a}`], [/^The agent chose (\w+) from the mail\.$/, (m, a) => `De agent koos ${NL[a] || a} uit de mail.`],
  [/^Working, last run (.+), (\d+) mails read$/i, (m, a, b) => `Werkt, laatste ronde ${a}, ${b} mails gelezen`], [/^paused since (\S+)$/, (m, a) => `gepauzeerd sinds ${a}`],
  [/^Gmail, (\S+), (connected|not connected since \S+)$/, (m, a, b) => `Gmail, ${a}, ${b === 'connected' ? 'verbonden' : b.replace('not connected since', 'niet verbonden sinds')}`],
  [/^(.+) \| mail like "(.*)" now goes to Other mail$/, (m, a, b) => `${a} | mail zoals "${b}" gaat nu naar Overige mail`], [/^mail like "(.*)" now goes to Other mail$/, (m, a) => `mail zoals "${a}" gaat nu naar Overige mail`],
  [/^when a mail and its door schedule disagree, it keeps asking you \(you chose (\d+)\)$/, (m, a) => `als mail en deurstaat verschillen, blijft hij het jou vragen (jij koos ${a})`],
  [/^you, (.+)$/, (m, a) => `jij, ${a}`], [/^From$/, () => 'Van'], [/^Door counts$/, () => 'Aantal deuren'],
  [/^(\d+) files$/, (m, a) => `${a} bestanden`], [/^Make calculation with (\d+) doors$/, (m, a) => `Calculatie maken met ${a} deuren`], [/^(\d+), you chose$/, (m, a) => `${a}, jouw keuze`],
  [/^Matte folie (\d+) m1, (\S+), if accepted$/, (m, a, b) => `Matte folie ${a} m1, ${b}, als akkoord`], [/^Systeemwand dicht (\d+) m1, (\S+), if accepted$/, (m, a, b) => `Systeemwand dicht ${a} m1, ${b}, als akkoord`],
  [/^Total excl\. VAT$/, () => 'Totaal excl. btw'], [/^(.+) is ready$/, (m, a) => `${a} is klaar`], [/^Price saved for (\S+)$/, (m, a) => `Prijs opgeslagen voor ${a}`],
];
const MON_RE = /\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g;
const eurNL = s => s.replace(/€\s?([\d,]+)\.(\d\d)/g, (m, a, b) => '€ ' + a.replace(/,/g, '.') + ',' + b);
function tr(t) {
  const lead = t.match(/^\s*/)[0], tail = t.match(/\s*$/)[0], core = t.trim(); if (!core) return t;
  let out = NL[core];
  if (out === undefined) for (const [re, fn] of PAT) { if (re.test(core)) { out = core.replace(re, fn); break; } }
  if (out === undefined) out = core;
  out = out.replace(/(: |, )(Offices|Sports hall|School wing B|Meeting rooms|Healthcare|Reception)\b/g, (m, p, a) => p + ({ Offices: 'Kantoren', 'Sports hall': 'Sporthal', 'School wing B': 'School vleugel B', 'Meeting rooms': 'Vergaderzalen', Healthcare: 'Zorg', Reception: 'Receptie' })[a]);
  out = eurNL(out.replace(MON_RE, (m, d, mo) => d + ' ' + MAAND[mo]));
  return lead + out + tail;
}
const SKIP = 'pre, script, style, textarea, .doc, .original';
/* The English stays the source: each swapped text remembers its original, so switching back restores it exactly. */
const ORIG = new WeakMap(), AORIG = new WeakMap();
function walk(root, fn) { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }); const ns = []; let n; while ((n = tw.nextNode())) ns.push(n); ns.forEach(fn); }
function apply(root = document.body) {
  const nl = window.UF_LANG === 'nl';
  walk(root, x => { if (nl) { if (ORIG.has(x) && x.textContent === ORIG.get(x).nl) return; const v = tr(x.textContent); if (v !== x.textContent) { ORIG.set(x, { en: x.textContent, nl: v }); x.textContent = v; } } else if (ORIG.has(x)) { const o = ORIG.get(x); if (x.textContent === o.nl) x.textContent = o.en; ORIG.delete(x); } });
  root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(e => ['placeholder', 'title', 'aria-label'].forEach(a => { const v = e.getAttribute(a); if (!v) return; const o = AORIG.get(e) || {};
    if (nl) { if (o[a] && o[a].nl === v) return; const t = tr(v); if (t !== v) { o[a] = { en: v, nl: t }; AORIG.set(e, o); e.setAttribute(a, t); } } else if (o[a]) { if (v === o[a].nl) e.setAttribute(a, o[a].en); delete o[a]; } }));
}
let busy = false;
const obs = new MutationObserver(() => { if (busy || window.UF_LANG !== 'nl') return; busy = true; apply(document.body); obs.takeRecords(); busy = false; });
obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
function setLang(l) { window.UF_LANG = l; document.documentElement.lang = l; busy = true; apply(document.body); obs.takeRecords(); busy = false; }
window.UF_I18N = { apply, tr, setLang, NL, PAT };
})();
