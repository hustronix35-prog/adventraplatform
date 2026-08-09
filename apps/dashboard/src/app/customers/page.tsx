import { Search, Filter, MoreHorizontal, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import { getCustomers } from '@/app/actions/customers';
import AddCustomerModal from '@/components/customers/AddCustomerModal';
import CustomerMenu from '@/components/customers/CustomerMenu';

export default async function CustomersPage() {
    const customers = await getCustomers();

    return (
        <div className="space-y-8" suppressHydrationWarning>
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
                    <p className="text-gray-500">Manage your customer base and view their history.</p>
                </div>
                <AddCustomerModal />
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search customers..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    <Filter className="w-4 h-4" />
                    Filters
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {customers.map((customer) => (
                    <div key={customer.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-gray-50 bg-gray-100 relative">
                                {customer.avatar ? (
                                    <Image src={customer.avatar} alt={customer.name} fill className="object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl font-bold">
                                        {customer.name.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <CustomerMenu customer={customer} />
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-1">{customer.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                            <MapPin className="w-4 h-4" />
                            {customer.location}
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Mail className="w-4 h-4 text-gray-400" />
                                {customer.email}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Phone className="w-4 h-4 text-gray-400" />
                                {customer.phone}
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Total Spent</p>
                                <p className="font-bold text-gray-900">{customer.totalSpent}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 mb-1">Trips</p>
                                <p className="font-bold text-gray-900">{customer.trips}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 mb-1">Status</p>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${customer.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {customer.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
